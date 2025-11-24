import hashlib
import json
from typing import List
from datetime import datetime

class Transaction:
    def __init__(self, sender, receiver, amount):
        self.sender = sender
        self.receiver = receiver
        self.amount = amount
        self.timestamp = str(datetime.now())
    
    def calculate_hash(self):
        transaction_string = json.dumps({
            "sender": self.sender,
            "receiver": self.receiver,
            "amount": self.amount,
            "timestamp": self.timestamp
        }, sort_keys=True)
        return hashlib.sha256(transaction_string.encode()).hexdigest()
    
    def __str__(self):
        return f"{self.sender} -> {self.receiver}: {self.amount}"

class MerkleTree:
    def __init__(self, transactions: List[Transaction]):
        self.transactions = transactions
        self.tree = []
        self.root = self.build_tree()
    
    def build_tree(self):
        """Build Merkle tree from transactions"""
        if not self.transactions:
            return None
        
        # Create leaf nodes (transaction hashes)
        current_level = [tx.calculate_hash() for tx in self.transactions]
        self.tree.append(current_level)
        
        # Build tree level by level
        while len(current_level) > 1:
            next_level = []
            
            # Process pairs of nodes
            for i in range(0, len(current_level), 2):
                left = current_level[i]
                
                # If odd number of nodes, duplicate the last one
                if i + 1 < len(current_level):
                    right = current_level[i + 1]
                else:
                    right = current_level[i]
                
                # Combine and hash
                combined = left + right
                parent_hash = hashlib.sha256(combined.encode()).hexdigest()
                next_level.append(parent_hash)
            
            self.tree.append(next_level)
            current_level = next_level
        
        return current_level[0] if current_level else None
    
    def get_proof(self, transaction_index):
        """Generate Merkle proof for a transaction"""
        if transaction_index >= len(self.transactions):
            return None
        
        proof = []
        index = transaction_index
        
        # Traverse from leaf to root
        for level in self.tree[:-1]:  # Exclude root
            if index % 2 == 0:  # Left node
                if index + 1 < len(level):
                    sibling = level[index + 1]
                    proof.append(("right", sibling))
                else:
                    sibling = level[index]
                    proof.append(("right", sibling))
            else:  # Right node
                sibling = level[index - 1]
                proof.append(("left", sibling))
            
            index = index // 2
        
        return proof
    
    def verify_proof(self, transaction, proof, root):
        """Verify Merkle proof"""
        current_hash = transaction.calculate_hash()
        
        for direction, sibling_hash in proof:
            if direction == "left":
                combined = sibling_hash + current_hash
            else:
                combined = current_hash + sibling_hash
            
            current_hash = hashlib.sha256(combined.encode()).hexdigest()
        
        return current_hash == root
    
    def display_tree(self):
        """Display Merkle tree structure"""
        print("MERKLE TREE STRUCTURE")
        print("=" * 70)
        for level_num, level in enumerate(reversed(self.tree)):
            print(f"Level {len(self.tree) - level_num - 1}:")
            for node in level:
                print(f"  {node[:16]}...")
        print("=" * 70)

class Block:
    def __init__(self, index, timestamp, transactions, previous_hash):
        self.index = index
        self.timestamp = timestamp
        self.transactions = transactions
        self.previous_hash = previous_hash
        
        # Build Merkle tree
        self.merkle_tree = MerkleTree(transactions)
        self.merkle_root = self.merkle_tree.root
        
        self.nonce = 0
        self.hash = self.calculate_hash()
    
    def calculate_hash(self):
        block_string = json.dumps({
            "index": self.index,
            "timestamp": str(self.timestamp),
            "merkle_root": self.merkle_root,
            "previous_hash": self.previous_hash,
            "nonce": self.nonce
        }, sort_keys=True)
        return hashlib.sha256(block_string.encode()).hexdigest()
    
    def mine_block(self, difficulty):
        target = "0" * difficulty
        while self.hash[:difficulty] != target:
            self.nonce += 1
            self.hash = self.calculate_hash()
        print(f"Block #{self.index} mined: {self.hash[:20]}...")

class Blockchain:
    def __init__(self):
        self.chain = [self.create_genesis_block()]
        self.difficulty = 3
    
    def create_genesis_block(self):
        genesis_tx = Transaction("Genesis", "Genesis", 0)
        return Block(0, datetime.now(), [genesis_tx], "0")
    
    def get_latest_block(self):
        return self.chain[-1]
    
    def add_block(self, transactions):
        previous_block = self.get_latest_block()
        new_block = Block(
            len(self.chain),
            datetime.now(),
            transactions,
            previous_block.hash
        )
        new_block.mine_block(self.difficulty)
        self.chain.append(new_block)
        return new_block

# Testing Merkle Tree Blockchain
if __name__ == "__main__":
    print("=" * 70)
    print("BLOCKCHAIN WITH MERKLE TREES")
    print("=" * 70)
    
    # Create blockchain
    blockchain = Blockchain()
    
    # Create transactions
    transactions = [
        Transaction("Alice", "Bob", 50),
        Transaction("Bob", "Charlie", 30),
        Transaction("Charlie", "David", 20),
        Transaction("David", "Eve", 15)
    ]
    
    print("Transactions:")
    for i, tx in enumerate(transactions):
        print(f"{i+1}. {tx}")
    
    # Add block with transactions
    print("Mining block with transactions...")
    block = blockchain.add_block(transactions)
    
    # Display Merkle tree
    block.merkle_tree.display_tree()
    
    # Display Merkle root
    print(f"Merkle Root: {block.merkle_root}")
    
    # Generate and verify proof
    print("" + "=" * 70)
    print("MERKLE PROOF VERIFICATION")
    print("=" * 70)
    
    tx_index = 1  # Verify second transaction
    transaction_to_verify = transactions[tx_index]
    
    print(f"Verifying transaction: {transaction_to_verify}")
    
    # Get proof
    proof = block.merkle_tree.get_proof(tx_index)
    print(f"Merkle Proof (path from leaf to root):")
    for i, (direction, hash_value) in enumerate(proof):
        print(f"  Step {i+1}: Sibling on {direction} - {hash_value[:20]}...")
    
    # Verify proof
    is_valid = block.merkle_tree.verify_proof(
        transaction_to_verify,
        proof,
        block.merkle_root
    )
    
    print(f"Proof verification: {'✓ VALID' if is_valid else '✗ INVALID'}")
    print("=" * 70)