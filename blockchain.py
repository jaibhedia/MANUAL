import hashlib
import json
from datetime import datetime

class Block:
    """Represents a single block in the blockchain"""
    
    def __init__(self, index, timestamp, data, previous_hash):
        self.index = index
        self.timestamp = timestamp
        self.data = data
        self.previous_hash = previous_hash
        self.nonce = 0
        self.hash = self.calculate_hash()
    
    def calculate_hash(self):
        """Calculate SHA-256 hash of the block"""
        block_string = json.dumps({
            "index": self.index,
            "timestamp": str(self.timestamp),
            "data": self.data,
            "previous_hash": self.previous_hash,
            "nonce": self.nonce
        }, sort_keys=True)
        return hashlib.sha256(block_string.encode()).hexdigest()
    
    def mine_block(self, difficulty):
        """Mine block with proof of work"""
        target = "0" * difficulty
        while self.hash[:difficulty] != target:
            self.nonce += 1
            self.hash = self.calculate_hash()
        print(f"Block mined: {self.hash}")

class Blockchain:
    """Manages the blockchain"""
    
    def __init__(self):
        self.chain = [self.create_genesis_block()]
        self.difficulty = 2
    
    def create_genesis_block(self):
        """Create the first block in the chain"""
        return Block(0, datetime.now(), "Genesis Block", "0")
    
    def get_latest_block(self):
        """Get the most recent block"""
        return self.chain[-1]
    
    def add_block(self, new_block):
        """Add a new block to the chain"""
        new_block.previous_hash = self.get_latest_block().hash
        new_block.mine_block(self.difficulty)
        self.chain.append(new_block)
    
    def is_chain_valid(self):
        """Validate the entire blockchain"""
        for i in range(1, len(self.chain)):
            current_block = self.chain[i]
            previous_block = self.chain[i-1]
            
            if current_block.hash != current_block.calculate_hash():
                return False
            if current_block.previous_hash != previous_block.hash:
                return False
            if current_block.hash[:self.difficulty] != "0" * self.difficulty:
                return False
        return True
    
    def display_chain(self):
        """Display the blockchain"""
        for block in self.chain:
            print(f"Block #{block.index}")
            print(f"Timestamp: {block.timestamp}")
            print(f"Data: {block.data}")
            print(f"Previous Hash: {block.previous_hash}")
            print(f"Hash: {block.hash}")
            print(f"Nonce: {block.nonce}")
            print("-" * 70)

# Main execution
if __name__ == "__main__":
    print("="*70)
    print("SIMPLE BLOCKCHAIN DEMONSTRATION")
    print("="*70)
    
    my_blockchain = Blockchain()
    
    print("Mining blocks...")
    my_blockchain.add_block(Block(1, datetime.now(), 
                                  {"amount": 100, "sender": "Alice", "receiver": "Bob"}, ""))
    my_blockchain.add_block(Block(2, datetime.now(), 
                                  {"amount": 50, "sender": "Bob", "receiver": "Charlie"}, ""))
    my_blockchain.add_block(Block(3, datetime.now(), 
                                  {"amount": 75, "sender": "Charlie", "receiver": "Alice"}, ""))
    
    print("" + "="*70)
    print("BLOCKCHAIN CONTENTS:")
    print("="*70)
    my_blockchain.display_chain()
    
    print(f"Is blockchain valid? {my_blockchain.is_chain_valid()}")
    
    print("Attempting to tamper with block #2...")
    my_blockchain.chain[2].data = {"amount": 1000, "sender": "Bob", "receiver": "Charlie"}
    print(f"Is blockchain valid after tampering? {my_blockchain.is_chain_valid()}")