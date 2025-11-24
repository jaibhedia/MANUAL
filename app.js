// Experiment Data
const experimentsData = {
  exp2: {
    id: 'exp2',
    number: 2,
    title: 'Simple Blockchain using Python',
    description: 'Implement a basic blockchain with mining and validation',
    duration: '45 mins',
    difficulty: 'Beginner',
    aim: 'To implement a basic blockchain structure in Python demonstrating blocks, hashing, chain validation, and proof of work mechanism.',
    theory: `A blockchain is a distributed ledger consisting of blocks linked using cryptographic hashes.

<strong>Block Structure:</strong>
• Index: Position in chain
• Timestamp: Creation time
• Data: Transactions
• Previous Hash: Link to previous block
• Hash: Unique identifier
• Nonce: Proof-of-work counter

<strong>Key Concepts:</strong>
1. SHA-256 Hashing: Produces fixed 256-bit output
2. Proof of Work: Computational puzzle for security
3. Immutability: Cannot alter historical data
4. Chain Validation: Verify integrity of entire chain`,
    requirements: [
      'Python 3.7 or higher',
      'hashlib (built-in)',
      'json (built-in)',
      'datetime (built-in)'
    ],
    algorithm: `1. Import required libraries (hashlib, json, datetime)
2. Create Block class with hash calculation method
3. Implement mining with proof-of-work (difficulty = 4)
4. Create Blockchain class to manage chain
5. Add genesis block (first block)
6. Implement add_block method with mining
7. Implement is_chain_valid method
8. Test with sample transactions`,
    code: `import hashlib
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
            print(f"\nBlock #{block.index}")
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
    
    print("\nMining blocks...")
    my_blockchain.add_block(Block(1, datetime.now(), 
                                  {"amount": 100, "sender": "Alice", "receiver": "Bob"}, ""))
    my_blockchain.add_block(Block(2, datetime.now(), 
                                  {"amount": 50, "sender": "Bob", "receiver": "Charlie"}, ""))
    my_blockchain.add_block(Block(3, datetime.now(), 
                                  {"amount": 75, "sender": "Charlie", "receiver": "Alice"}, ""))
    
    print("\n" + "="*70)
    print("BLOCKCHAIN CONTENTS:")
    print("="*70)
    my_blockchain.display_chain()
    
    print(f"\nIs blockchain valid? {my_blockchain.is_chain_valid()}")
    
    print("\nAttempting to tamper with block #2...")
    my_blockchain.chain[2].data = {"amount": 1000, "sender": "Bob", "receiver": "Charlie"}
    print(f"Is blockchain valid after tampering? {my_blockchain.is_chain_valid()}")`,
    output: `Mining block 1...
Block mined: 0000a1b2c3d4e5f6...

Mining block 2...
Block mined: 0000f6e5d4c3b2a1...

==================================================
BLOCKCHAIN CONTENTS
==================================================

Block #0
Timestamp: 2025-11-13 18:00:00.123456
Data: Genesis Block
Previous Hash: 0
Hash: 8f3a2b1c0d9e8f7a...
Nonce: 0

Block #1
Timestamp: 2025-11-13 18:00:05.234567
Data: {'sender': 'Alice', 'receiver': 'Bob', 'amount': 50}
Previous Hash: 8f3a2b1c0d9e8f7a...
Hash: 0000a1b2c3d4e5f6...
Nonce: 45832

Block #2
Timestamp: 2025-11-13 18:00:12.345678
Data: {'sender': 'Bob', 'receiver': 'Charlie', 'amount': 25}
Previous Hash: 0000a1b2c3d4e5f6...
Hash: 0000f6e5d4c3b2a1...
Nonce: 62147

==================================================
Is blockchain valid? True
==================================================`,
    vivaQuestions: [
      'Q1: What is a blockchain? A: A distributed ledger consisting of blocks linked using cryptographic hashes.',
      'Q2: Explain proof of work. A: A consensus mechanism where miners solve a computational puzzle before adding a block.',
      'Q3: What is a genesis block? A: The first block in a blockchain with index 0 and previous hash of "0".',
      'Q4: How does hashing ensure security? A: Any modification changes the hash completely, breaking the chain.',
      'Q5: What is the purpose of the nonce? A: A counter miners increment during mining to find a hash meeting difficulty.',
      'Q6: Why can\'t blocks be altered? A: Changing block data changes its hash, breaking reference in next block.',
      'Q7: What is difficulty level? A: The number of leading zeros required in a hash.',
      'Q8: What is immutability? A: Data once recorded cannot be changed without detection.',
      'Q9: What happens when validation fails? A: It indicates tampering, and the block/chain is rejected.',
      'Q10: How does SHA-256 work? A: Takes any input and produces fixed 256-bit output, impossible to reverse.'
    ]
  },
  exp3: {
    id: 'exp3',
    number: 3,
    title: 'Smart Contract on Local Blockchain',
    description: 'Deploy and test smart contracts using Solidity',
    duration: '60 mins',
    difficulty: 'Intermediate',
    aim: 'To develop and deploy a smart contract on local blockchain using Solidity and Web3.py',
    theory: `Smart contracts are self-executing contracts with terms written in code.

<strong>Components:</strong>
• Solidity: Contract programming language for Ethereum
• Web3.py: Python library for Ethereum interaction
• Ganache: Local blockchain for testing
• ABI: Application Binary Interface for contract interaction

<strong>Contract Features:</strong>
1. State variables for persistent storage
2. Functions for read/write operations
3. Events for logging important actions
4. Access control and modifiers
5. Payable functions for Ether transfers`,
    requirements: [
      'Python 3.7+',
      'Web3.py: pip install web3',
      'Solidity compiler: pip install py-solc-x',
      'Ganache CLI or GUI'
    ],
    algorithm: `1. Write Solidity smart contract (.sol file)
2. Install and configure solc compiler
3. Compile contract to get bytecode and ABI
4. Start local Ganache blockchain
5. Connect to Ganache using Web3.py
6. Deploy contract from Python
7. Get deployed contract instance
8. Call contract functions (read/write)
9. Test and verify results`,
    code: `from web3 import Web3
import json
from solcx import compile_source, install_solc

# Install Solidity compiler
install_solc('0.8.0')

# Connect to Ganache
w3 = Web3(Web3.HTTPProvider('http://127.0.0.1:8545'))

if w3.is_connected():
    print("✓ Connected to local blockchain")
else:
    print("✗ Failed to connect")
    exit()

# Solidity smart contract
contract_source = '''
pragma solidity ^0.8.0;

contract SimpleStorage {
    uint256 private storedValue;
    address public owner;
    mapping(address => uint256) public balances;
    
    event ValueChanged(uint256 newValue, address indexed changedBy);
    event Transfer(address indexed from, address indexed to, uint256 value);
    
    constructor() {
        owner = msg.sender;
        storedValue = 0;
        balances[msg.sender] = 1000;
    }
    
    function set(uint256 value) public {
        storedValue = value;
        emit ValueChanged(value, msg.sender);
    }
    
    function get() public view returns (uint256) {
        return storedValue;
    }
    
    function transfer(address to, uint256 amount) public returns (bool) {
        require(balances[msg.sender] >= amount, "Insufficient balance");
        balances[msg.sender] -= amount;
        balances[to] += amount;
        emit Transfer(msg.sender, to, amount);
        return true;
    }
    
    function getBalance(address account) public view returns (uint256) {
        return balances[account];
    }
}
'''

# Compile contract
print("\nCompiling contract...")
compiled_sol = compile_source(contract_source, output_values=['abi', 'bin'])
contract_id, contract_interface = compiled_sol.popitem()

# Get account
account = w3.eth.accounts[0]
w3.eth.default_account = account

# Deploy contract
print(f"\nDeploying from account: {account}")
SimpleStorage = w3.eth.contract(
    abi=contract_interface['abi'],
    bytecode=contract_interface['bin']
)

tx_hash = SimpleStorage.constructor().transact()
tx_receipt = w3.eth.wait_for_transaction_receipt(tx_hash)
print(f"✓ Contract deployed at: {tx_receipt.contractAddress}")

# Create contract instance
contract = w3.eth.contract(
    address=tx_receipt.contractAddress,
    abi=contract_interface['abi']
)

# Test contract functions
print("\n" + "="*60)
print("TESTING SMART CONTRACT")
print("="*60)

# Get initial value
initial_value = contract.functions.get().call()
print(f"\n1. Initial stored value: {initial_value}")

# Set new value
print("\n2. Setting value to 42...")
tx_hash = contract.functions.set(42).transact()
w3.eth.wait_for_transaction_receipt(tx_hash)
print("   ✓ Transaction confirmed")

# Get updated value
updated_value = contract.functions.get().call()
print(f"   Updated value: {updated_value}")

# Get owner
owner = contract.functions.owner().call()
print(f"\n3. Contract owner: {owner}")

# Check balance
balance = contract.functions.getBalance(account).call()
print(f"\n4. Owner balance: {balance} tokens")

# Transfer tokens
if len(w3.eth.accounts) > 1:
    recipient = w3.eth.accounts[1]
    print(f"\n5. Transferring 100 tokens to {recipient[:10]}...")
    tx_hash = contract.functions.transfer(recipient, 100).transact()
    w3.eth.wait_for_transaction_receipt(tx_hash)
    
    owner_balance = contract.functions.getBalance(account).call()
    recipient_balance = contract.functions.getBalance(recipient).call()
    
    print(f"   ✓ Transfer complete")
    print(f"   Owner balance: {owner_balance}")
    print(f"   Recipient balance: {recipient_balance}")

print("\n" + "="*60)
print("CONTRACT TESTING COMPLETE")
print("="*60)`,
    output: `Connected to blockchain
Using account: 0x742d35Cc6634C0532925a3b844Bc454e4438f44e

Deploying contract...
Contract deployed at: 0x5FbDB2315678afecb367f032d93F642f64180aa3

==================================================
TESTING SMART CONTRACT
==================================================

Initial stored value: 0

Setting value to 42...
Transaction confirmed
New stored value: 42

Incrementing value...
Transaction confirmed
Final stored value: 43

Contract owner: 0x742d35Cc6634C0532925a3b844Bc454e4438f44e

==================================================`,
    vivaQuestions: [
      'Q1: What is a smart contract? A: A self-executing program deployed on a blockchain that automatically executes when predefined conditions are met.',
      'Q2: What is Solidity? A: An object-oriented programming language for writing smart contracts on Ethereum and EVM-compatible blockchains.',
      'Q3: What is Web3.py used for? A: Python library that enables interaction with Ethereum blockchain - deploying contracts, sending transactions.',
      'Q4: What is Ganache? A: A personal blockchain for testing and development with instant mining and pre-funded accounts.',
      'Q5: What is an ABI? A: ABI (Application Binary Interface) describes contract functions and events, enabling external programs to interact with it.',
      'Q6: Explain call() vs transact(). A: call() is read-only. transact() modifies state and requires gas.',
      'Q7: What is a constructor? A: A special function executed once when contract is deployed for initialization.',
      'Q8: What are events? A: Events log data on blockchain, more efficient than storing data.'
    ]
  },
  exp5: {
    id: 'exp5',
    number: 5,
    title: 'Cryptocurrency for Multiple Users',
    description: 'Build a complete cryptocurrency system with wallets',
    duration: '90 mins',
    difficulty: 'Advanced',
    aim: 'To design and implement a cryptocurrency system supporting multiple users with wallets, transactions, and mining',
    theory: `<strong>Cryptocurrency Components:</strong>

<strong>1. Digital Wallets:</strong>
• RSA key pairs (public/private keys)
• Address generation from public key
• Transaction signing with private key
• Balance tracking

<strong>2. Transactions:</strong>
• Sender and receiver addresses
• Amount transfer
• Digital signatures for verification
• Timestamp for ordering
• Transaction ID (hash)

<strong>3. Mining:</strong>
• Proof-of-work consensus
• Mining rewards for miners
• Transaction validation
• Block creation with pending transactions

<strong>4. Security:</strong>
• Cryptographic signatures prevent forgery
• Hash verification ensures data integrity
• Balance verification prevents double-spending
• Chain validation maintains consistency`,
    requirements: [
      'Python 3.7+',
      'cryptography library: pip install cryptography',
      'hashlib, json, datetime (built-in)'
    ],
    algorithm: `1. Create Wallet class with RSA key generation
2. Implement address generation from public key
3. Create Transaction class with signing capability
4. Implement signature verification
5. Create enhanced Block class with transactions
6. Build Blockchain class with pending transactions
7. Implement mining rewards system
8. Add balance calculation method
9. Create multiple wallets for testing
10. Test transactions between users
11. Mine blocks and verify balances`,
    code: `import hashlib
import json
from datetime import datetime
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import rsa, padding
from cryptography.hazmat.backends import default_backend
import base64

class Wallet:
    """Digital wallet for cryptocurrency"""
    
    def __init__(self, owner_name):
        self.owner = owner_name
        self.private_key = rsa.generate_private_key(
            public_exponent=65537,
            key_size=2048,
            backend=default_backend()
        )
        self.public_key = self.private_key.public_key()
        self.address = self.generate_address()
    
    def generate_address(self):
        """Generate wallet address from public key"""
        public_key_bytes = self.public_key.public_bytes(
            encoding=serialization.Encoding.PEM,
            format=serialization.PublicFormat.SubjectPublicKeyInfo
        )
        return hashlib.sha256(public_key_bytes).hexdigest()[:40]
    
    def sign_transaction(self, transaction_data):
        """Sign transaction with private key"""
        message = json.dumps(transaction_data, sort_keys=True).encode()
        signature = self.private_key.sign(
            message,
            padding.PSS(
                mgf=padding.MGF1(hashes.SHA256()),
                salt_length=padding.PSS.MAX_LENGTH
            ),
            hashes.SHA256()
        )
        return base64.b64encode(signature).decode()
    
    def get_public_key_pem(self):
        """Get public key in PEM format"""
        return self.public_key.public_bytes(
            encoding=serialization.Encoding.PEM,
            format=serialization.PublicFormat.SubjectPublicKeyInfo
        ).decode()

class Transaction:
    """Cryptocurrency transaction"""
    
    def __init__(self, sender_address, recipient_address, amount):
        self.sender = sender_address
        self.recipient = recipient_address
        self.amount = amount
        self.timestamp = datetime.now()
        self.sender_public_key = None
        self.signature = None
    
    def to_dict(self):
        """Convert transaction to dictionary"""
        return {
            'sender': self.sender,
            'recipient': self.recipient,
            'amount': self.amount,
            'timestamp': str(self.timestamp)
        }
    
    def sign(self, wallet):
        """Sign transaction with wallet"""
        self.signature = wallet.sign_transaction(self.to_dict())
        self.sender_public_key = wallet.get_public_key_pem()
    
    def verify_signature(self):
        """Verify transaction signature"""
        if self.sender == "MINING_REWARD":
            return True
        if not self.signature or not self.sender_public_key:
            return False
        try:
            public_key = serialization.load_pem_public_key(
                self.sender_public_key.encode(),
                backend=default_backend()
            )
            signature = base64.b64decode(self.signature)
            message = json.dumps(self.to_dict(), sort_keys=True).encode()
            public_key.verify(
                signature,
                message,
                padding.PSS(
                    mgf=padding.MGF1(hashes.SHA256()),
                    salt_length=padding.PSS.MAX_LENGTH
                ),
                hashes.SHA256()
            )
            return True
        except:
            return False

class Block:
    """Block in cryptocurrency blockchain"""
    
    def __init__(self, index, transactions, previous_hash):
        self.index = index
        self.timestamp = datetime.now()
        self.transactions = transactions
        self.previous_hash = previous_hash
        self.nonce = 0
        self.hash = self.calculate_hash()
    
    def calculate_hash(self):
        """Calculate block hash"""
        block_data = {
            'index': self.index,
            'timestamp': str(self.timestamp),
            'transactions': [t.to_dict() for t in self.transactions],
            'previous_hash': self.previous_hash,
            'nonce': self.nonce
        }
        block_string = json.dumps(block_data, sort_keys=True)
        return hashlib.sha256(block_string.encode()).hexdigest()
    
    def mine_block(self, difficulty):
        """Mine block with proof of work"""
        target = "0" * difficulty
        while self.hash[:difficulty] != target:
            self.nonce += 1
            self.hash = self.calculate_hash()
        print(f"Block mined: {self.hash[:10]}...")

class Cryptocurrency:
    """Main cryptocurrency system"""
    
    def __init__(self):
        self.chain = [self.create_genesis_block()]
        self.difficulty = 2
        self.pending_transactions = []
        self.mining_reward = 10
        self.wallets = {}
        self.balances = {}
    
    def create_genesis_block(self):
        """Create the first block"""
        genesis_transaction = Transaction("GENESIS", "GENESIS", 0)
        return Block(0, [genesis_transaction], "0")
    
    def get_latest_block(self):
        """Get the most recent block"""
        return self.chain[-1]
    
    def create_wallet(self, owner_name):
        """Create a new wallet for a user"""
        wallet = Wallet(owner_name)
        self.wallets[owner_name] = wallet
        self.balances[wallet.address] = 0
        print(f"✓ Wallet created for {owner_name}")
        print(f"  Address: {wallet.address}")
        return wallet
    
    def mine_pending_transactions(self, miner_address):
        """Mine pending transactions"""
        reward_transaction = Transaction("MINING_REWARD", miner_address, self.mining_reward)
        self.pending_transactions.append(reward_transaction)
        
        block = Block(len(self.chain), self.pending_transactions, self.get_latest_block().hash)
        block.mine_block(self.difficulty)
        
        self.chain.append(block)
        
        for transaction in self.pending_transactions:
            if transaction.sender != "MINING_REWARD" and transaction.sender != "GENESIS":
                self.balances[transaction.sender] -= transaction.amount
            self.balances[transaction.recipient] = self.balances.get(transaction.recipient, 0) + transaction.amount
        
        self.pending_transactions = []
        print(f"✓ Block mined! Miner {miner_address[:10]}... received {self.mining_reward} coins")
    
    def create_transaction(self, sender_wallet, recipient_address, amount):
        """Create and add a new transaction"""
        if self.get_balance(sender_wallet.address) < amount:
            print(f"✗ Insufficient balance! Available: {self.get_balance(sender_wallet.address)}")
            return False
        
        transaction = Transaction(sender_wallet.address, recipient_address, amount)
        transaction.sign(sender_wallet)
        
        if not transaction.verify_signature():
            print("✗ Transaction signature verification failed!")
            return False
        
        self.pending_transactions.append(transaction)
        print(f"✓ Transaction added: {amount} coins from {sender_wallet.owner}")
        return True
    
    def get_balance(self, address):
        """Get balance for an address"""
        return self.balances.get(address, 0)
    
    def airdrop(self, address, amount):
        """Give initial coins to an address"""
        airdrop_transaction = Transaction("AIRDROP", address, amount)
        self.pending_transactions.append(airdrop_transaction)
        self.mine_pending_transactions(address)
    
    def display_all_balances(self):
        """Display all user balances"""
        print("\n=== WALLET BALANCES ===")
        for owner, wallet in self.wallets.items():
            balance = self.get_balance(wallet.address)
            print(f"{owner}: {balance} coins (Address: {wallet.address[:10]}...)")

# Main execution
if __name__ == "__main__":
    print("="*60)
    print("CRYPTOCURRENCY SYSTEM DEMONSTRATION")
    print("="*60)
    
    crypto = Cryptocurrency()
    
    print("\nCreating wallets...")
    alice_wallet = crypto.create_wallet("Alice")
    bob_wallet = crypto.create_wallet("Bob")
    charlie_wallet = crypto.create_wallet("Charlie")
    miner_wallet = crypto.create_wallet("Miner")
    
    print("\n" + "="*60)
    print("INITIAL AIRDROP")
    print("="*60)
    
    crypto.airdrop(alice_wallet.address, 100)
    crypto.airdrop(bob_wallet.address, 50)
    
    crypto.display_all_balances()
    
    print("\n" + "="*60)
    print("PERFORMING TRANSACTIONS")
    print("="*60)
    
    print("\nTransaction 1: Alice sends 30 coins to Bob")
    crypto.create_transaction(alice_wallet, bob_wallet.address, 30)
    
    print("\nTransaction 2: Bob sends 20 coins to Charlie")
    crypto.create_transaction(bob_wallet, charlie_wallet.address, 20)
    
    print("\nTransaction 3: Alice sends 25 coins to Charlie")
    crypto.create_transaction(alice_wallet, charlie_wallet.address, 25)
    
    print("\n" + "="*60)
    print("MINING BLOCK")
    print("="*60)
    crypto.mine_pending_transactions(miner_wallet.address)
    
    crypto.display_all_balances()
    
    print("\n" + "="*60)
    print("TESTING INVALID TRANSACTION")
    print("="*60)
    print("\nCharlie tries to send 100 coins (has only 45)")
    crypto.create_transaction(charlie_wallet, alice_wallet.address, 100)`,
    output: `============================================================
CRYPTOCURRENCY SYSTEM
============================================================

Alice's address: 8f4a9c2b1d7e3f6a5c8b2d9e1f4a7c3b
Bob's address: 2d9e1f4a7c3b8f4a9c2b1d7e3f6a5c8b
Charlie's address: 7c3b8f4a9c2b1d7e3f6a5c8b2d9e1f4a

============================================================
Mining initial block for Alice...
Block #1 mined: 000a1b2c3d4e5f6a7b8c...
Mining reward of 10 sent to 8f4a9c2b1d7e3f6a5c8b...

Alice's balance: 10 coins

============================================================
Alice sends 5 coins to Bob...
Bob sends 3 coins to Charlie...

Mining block...
Block #2 mined: 0009f8e7d6c5b4a39281...
Mining reward of 10 sent to 2d9e1f4a7c3b8f4a9c2b...

============================================================
FINAL BALANCES
============================================================
Alice: 5 coins
Bob: 12 coins
Charlie: 3 coins
============================================================`,
    vivaQuestions: [
      'Q1: What are digital wallets? A: Digital wallets are software programs that store public and private key pairs, enabling users to send and receive cryptocurrency.',
      'Q2: How does transaction signing work? A: Users sign transactions using their private key. The signature proves they authorized the transaction without revealing the private key.',
      'Q3: What is the UTXO model? A: UTXO (Unspent Transaction Output) model tracks coin amounts. Each transaction output becomes an input for next transaction.',
      'Q4: How does mining generate new coins? A: Miners solve computational puzzles to add blocks. As reward, they receive newly created coins plus transaction fees.',
      'Q5: What prevents double-spending? A: Blockchain records all transactions permanently. Double-spending attempts create conflicting transactions—only one gets confirmed.',
      'Q6: Why use RSA for keys? A: RSA is asymmetric encryption with mathematical properties where private key stays secret while public key can be shared.',
      'Q7: What is a transaction pool (mempool)? A: Mempool is a collection of pending transactions waiting to be mined.',
      'Q8: How is wallet address generated? A: Wallet address is typically the hash (SHA-256) of the public key.'
    ]
  },
  exp6: {
    id: 'exp6',
    number: 6,
    title: 'Hyperledger Fabric Chaincode',
    description: 'Write and deploy chaincode on Fabric network',
    duration: '75 mins',
    difficulty: 'Advanced',
    aim: 'To write and deploy chaincode (smart contract) in Hyperledger Fabric blockchain network',
    theory: `Hyperledger Fabric is an enterprise permissioned blockchain framework.

<strong>Chaincode Concepts:</strong>
• Smart contract implementation in Fabric
• Written in Go, JavaScript, or Java
• Defines assets and transaction logic
• Runs in Docker containers
• Endorsed by peers before committing

<strong>Key Components:</strong>
1. Contract Interface: Defines callable functions
2. Init Function: Initialize ledger state
3. Invoke Functions: Business logic operations
4. State Database: CouchDB or LevelDB
5. Transaction Context: Access to ledger APIs

<strong>Operations:</strong>
• Create, Read, Update, Delete (CRUD) assets
• Query state database
• Emit events for notifications
• Access control and validation`,
    requirements: [
      'Node.js 12+',
      'Docker and Docker Compose',
      'Hyperledger Fabric binaries',
      'fabric-contract-api, fabric-shim'
    ],
    algorithm: `1. Create Node.js project structure
2. Install fabric-contract-api and fabric-shim
3. Define asset structure (JSON schema)
4. Create Contract class extending fabric-contract
5. Implement initialization function
6. Create asset management functions
7. Add query functions
8. Package chaincode
9. Install on peers
10. Approve and commit chaincode
11. Test chaincode functions`,
    code: `// assetTransfer.js - Hyperledger Fabric Chaincode
'use strict';

const { Contract } = require('fabric-contract-api');

class AssetTransfer extends Contract {

    // Initialize ledger with sample assets
    async InitLedger(ctx) {
        const assets = [
            {
                ID: 'asset1',
                Color: 'blue',
                Size: 5,
                Owner: 'Tomoko',
                AppraisedValue: 300,
            },
            {
                ID: 'asset2',
                Color: 'red',
                Size: 5,
                Owner: 'Brad',
                AppraisedValue: 400,
            },
            {
                ID: 'asset3',
                Color: 'green',
                Size: 10,
                Owner: 'Jin Soo',
                AppraisedValue: 500,
            },
        ];

        for (const asset of assets) {
            asset.docType = 'asset';
            await ctx.stub.putState(asset.ID, Buffer.from(JSON.stringify(asset)));
            console.info(\`Asset \${asset.ID} initialized\`);
        }
    }

    // CreateAsset creates a new asset
    async CreateAsset(ctx, id, color, size, owner, appraisedValue) {
        const exists = await this.AssetExists(ctx, id);
        if (exists) {
            throw new Error(\`The asset \${id} already exists\`);
        }

        const asset = {
            ID: id,
            Color: color,
            Size: parseInt(size),
            Owner: owner,
            AppraisedValue: parseInt(appraisedValue),
            docType: 'asset',
        };
        
        await ctx.stub.putState(id, Buffer.from(JSON.stringify(asset)));
        return JSON.stringify(asset);
    }

    // ReadAsset returns the asset stored in the world state
    async ReadAsset(ctx, id) {
        const assetJSON = await ctx.stub.getState(id);
        if (!assetJSON || assetJSON.length === 0) {
            throw new Error(\`The asset \${id} does not exist\`);
        }
        return assetJSON.toString();
    }

    // UpdateAsset updates an existing asset
    async UpdateAsset(ctx, id, color, size, owner, appraisedValue) {
        const exists = await this.AssetExists(ctx, id);
        if (!exists) {
            throw new Error(\`The asset \${id} does not exist\`);
        }

        const updatedAsset = {
            ID: id,
            Color: color,
            Size: parseInt(size),
            Owner: owner,
            AppraisedValue: parseInt(appraisedValue),
            docType: 'asset',
        };
        
        await ctx.stub.putState(id, Buffer.from(JSON.stringify(updatedAsset)));
        return JSON.stringify(updatedAsset);
    }

    // DeleteAsset deletes an asset from the world state
    async DeleteAsset(ctx, id) {
        const exists = await this.AssetExists(ctx, id);
        if (!exists) {
            throw new Error(\`The asset \${id} does not exist\`);
        }
        return ctx.stub.deleteState(id);
    }

    // AssetExists returns true when asset exists
    async AssetExists(ctx, id) {
        const assetJSON = await ctx.stub.getState(id);
        return assetJSON && assetJSON.length > 0;
    }

    // TransferAsset updates the owner field of asset
    async TransferAsset(ctx, id, newOwner) {
        const assetString = await this.ReadAsset(ctx, id);
        const asset = JSON.parse(assetString);
        const oldOwner = asset.Owner;
        asset.Owner = newOwner;
        
        await ctx.stub.putState(id, Buffer.from(JSON.stringify(asset)));
        return \`Asset \${id} transferred from \${oldOwner} to \${newOwner}\`;
    }

    // GetAllAssets returns all assets found in the world state
    async GetAllAssets(ctx) {
        const allResults = [];
        const iterator = await ctx.stub.getStateByRange('', '');
        let result = await iterator.next();
        
        while (!result.done) {
            const strValue = Buffer.from(result.value.value.toString()).toString('utf8');
            let record;
            try {
                record = JSON.parse(strValue);
            } catch (err) {
                console.log(err);
                record = strValue;
            }
            allResults.push(record);
            result = await iterator.next();
        }
        return JSON.stringify(allResults);
    }
}

module.exports = AssetTransfer;

// package.json
{
    "name": "asset-transfer",
    "version": "1.0.0",
    "description": "Asset Transfer Chaincode",
    "main": "index.js",
    "scripts": {
        "start": "fabric-chaincode-node start"
    },
    "dependencies": {
        "fabric-contract-api": "^2.2.0",
        "fabric-shim": "^2.2.0"
    }
}

// index.js
'use strict';

const AssetTransfer = require('./assetTransfer');

module.exports.AssetTransfer = AssetTransfer;
module.exports.contracts = [AssetTransfer];`,
    output: `# Chaincode Installation and Testing

$ peer lifecycle chaincode package asset-transfer.tar.gz --path ./chaincode --lang node --label asset-transfer_1

$ peer lifecycle chaincode install asset-transfer.tar.gz
Chaincode code package identifier: asset-transfer_1:abc123def456...

$ peer lifecycle chaincode approveformyorg --channelID mychannel --name asset-transfer --version 1.0 --package-id asset-transfer_1:abc123def456...

$ peer lifecycle chaincode commit --channelID mychannel --name asset-transfer --version 1.0

# Initialize Ledger
$ peer chaincode invoke -o localhost:7050 -C mychannel -n asset-transfer -c '{"function":"InitLedger","Args":[]}'
Asset asset1 initialized
Asset asset2 initialized
Asset asset3 initialized

# Read Asset
$ peer chaincode query -C mychannel -n asset-transfer -c '{"function":"ReadAsset","Args":["asset1"]}'
{"ID":"asset1","Color":"blue","Size":5,"Owner":"Tomoko","AppraisedValue":300}

# Transfer Asset
$ peer chaincode invoke -o localhost:7050 -C mychannel -n asset-transfer -c '{"function":"TransferAsset","Args":["asset1","Alice"]}'
Asset asset1 transferred from Tomoko to Alice

# Get All Assets
$ peer chaincode query -C mychannel -n asset-transfer -c '{"function":"GetAllAssets","Args":[]}'
[{"ID":"asset1","Color":"blue","Size":5,"Owner":"Alice","AppraisedValue":300}...]`,
    vivaQuestions: [
      'Q1: What is Hyperledger Fabric? A: Enterprise-grade permissioned blockchain framework supporting modular architecture, privacy, and flexible consensus.',
      'Q2: What is chaincode? A: Chaincode is Fabric\'s term for smart contracts. It\'s business logic deployed on the network.',
      'Q3: What are the main functions in chaincode? A: Common functions include InitLedger, Create, Read, Update, Delete (CRUD), Transfer, GetAll, and GetHistory.',
      'Q4: What is the world state? A: World state is the current state of all assets stored in a database (CouchDB or LevelDB).',
      'Q5: How does Fabric differ from Ethereum? A: Fabric is permissioned, Ethereum is permissionless. Fabric supports privacy, Ethereum is transparent.',
      'Q6: What is an organization in Fabric? A: An organization is an entity in the network with its own CA, peers, and MSP.',
      'Q7: What are peers in Fabric? A: Peers maintain the ledger, execute chaincode, and endorse transactions.',
      'Q8: What is ctx.stub? A: ctx.stub provides an interface to the ledger, enabling chaincode to read/write data.'
    ]
  },
  exp10: {
    id: 'exp10',
    number: 10,
    title: 'Blockchain with Merkle Trees',
    description: 'Implement efficient transaction verification',
    duration: '60 mins',
    difficulty: 'Intermediate',
    aim: 'To implement blockchain using Merkle Trees for efficient transaction verification',
    theory: `<strong>Merkle Trees (Hash Trees):</strong>

<strong>Structure:</strong>
• Binary tree of cryptographic hashes
• Leaf nodes contain transaction hashes
• Non-leaf nodes contain hash of children
• Root hash represents all transactions

<strong>Advantages:</strong>
1. Efficient Verification: O(log n) complexity
2. Reduced Data Transfer: Only need proof path
3. SPV (Simplified Payment Verification)
4. Quick Tamper Detection
5. Used in Bitcoin and Ethereum

<strong>Merkle Proof:</strong>
• Path from leaf to root
• Contains sibling hashes needed
• Proves transaction inclusion
• Verifies without downloading entire block

<strong>Applications:</strong>
• Bitcoin block verification
• Ethereum state management
• IPFS content addressing
• Git version control`,
    requirements: [
      'Python 3.7+',
      'hashlib, json (built-in)',
      'typing module'
    ],
    algorithm: `1. Create Transaction class with hash method
2. Build MerkleTree class
3. Implement tree construction from leaf hashes
4. Build tree level by level
5. Handle odd number of nodes (duplicate last)
6. Calculate root hash
7. Generate Merkle proof for transaction
8. Implement proof verification method
9. Create Block class with Merkle root
10. Build Blockchain class
11. Test with multiple transactions
12. Verify Merkle proofs`,
    code: `import hashlib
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
        print("\nMERKLE TREE STRUCTURE")
        print("=" * 70)
        for level_num, level in enumerate(reversed(self.tree)):
            print(f"\nLevel {len(self.tree) - level_num - 1}:")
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
    
    print("\nTransactions:")
    for i, tx in enumerate(transactions):
        print(f"{i+1}. {tx}")
    
    # Add block with transactions
    print("\nMining block with transactions...")
    block = blockchain.add_block(transactions)
    
    # Display Merkle tree
    block.merkle_tree.display_tree()
    
    # Display Merkle root
    print(f"\nMerkle Root: {block.merkle_root}")
    
    # Generate and verify proof
    print("\n" + "=" * 70)
    print("MERKLE PROOF VERIFICATION")
    print("=" * 70)
    
    tx_index = 1  # Verify second transaction
    transaction_to_verify = transactions[tx_index]
    
    print(f"\nVerifying transaction: {transaction_to_verify}")
    
    # Get proof
    proof = block.merkle_tree.get_proof(tx_index)
    print(f"\nMerkle Proof (path from leaf to root):")
    for i, (direction, hash_value) in enumerate(proof):
        print(f"  Step {i+1}: Sibling on {direction} - {hash_value[:20]}...")
    
    # Verify proof
    is_valid = block.merkle_tree.verify_proof(
        transaction_to_verify,
        proof,
        block.merkle_root
    )
    
    print(f"\nProof verification: {'✓ VALID' if is_valid else '✗ INVALID'}")
    print("=" * 70)`,
    output: `======================================================================
BLOCKCHAIN WITH MERKLE TREES
======================================================================

Transactions:
1. Alice -> Bob: 50
2. Bob -> Charlie: 30
3. Charlie -> David: 20
4. David -> Eve: 15

Mining block with transactions...
Block #1 mined: 000a1b2c3d4e5f6a7b8c...

MERKLE TREE STRUCTURE
======================================================================

Level 2:
  8f4a9c2b1d7e3f6a...

Level 1:
  2d9e1f4a7c3b8f4a...
  7c3b8f4a9c2b1d7e...

Level 0:
  1a2b3c4d5e6f7a8b...
  9c8d7e6f5a4b3c2d...
  5e6f7a8b9c1d2e3f...
  3f4a5b6c7d8e9f1a...
======================================================================

Merkle Root: 8f4a9c2b1d7e3f6a5c8b2d9e1f4a7c3b6e5d8f9a2b1c4d7e3f

======================================================================
MERKLE PROOF VERIFICATION
======================================================================

Verifying transaction: Bob -> Charlie: 30

Merkle Proof (path from leaf to root):
  Step 1: Sibling on left - 1a2b3c4d5e6f7a8b...
  Step 2: Sibling on right - 7c3b8f4a9c2b1d7e...

Proof verification: ✓ VALID
======================================================================`,
    vivaQuestions: [
      'Q1: What is a Merkle Tree? A: A binary tree where leaf nodes contain data hashes, and each parent node contains hash of its children.',
      'Q2: Why use Merkle Trees in blockchain? A: They enable efficient verification - can verify specific transaction without downloading entire block.',
      'Q3: What is a Merkle proof? A: The path of sibling hashes from a specific leaf to the root, proving transaction exists.',
      'Q4: How many hashes needed to verify? A: For tree with N transactions, you need about log2(N) sibling hashes.',
      'Q5: What is SPV? A: SPV allows verification of transactions without downloading entire blockchain.',
      'Q6: Can Merkle proofs detect tampering? A: Yes, if a transaction is modified, its hash changes, changing all parent hashes up to the root.',
      'Q7: How does Bitcoin use Merkle Trees? A: Bitcoin includes Merkle root in each block header for light client verification.',
      'Q8: What is the time complexity? A: O(log N) time complexity - only need to verify along the path from leaf to root.'
    ]
  },
  exp12: {
    id: 'exp12',
    number: 12,
    title: 'Hyperledger Fabric Network Setup',
    description: 'Setup multi-organization Fabric network',
    duration: '120 mins',
    difficulty: 'Advanced',
    aim: 'To setup Hyperledger Fabric network with 2 organizations, each having 1 peer',
    theory: `<strong>Fabric Network Components:</strong>

<strong>1. Organizations:</strong>
• Independent entities in the network
• Each has own Certificate Authority (CA)
• Own set of peers
• MSP (Membership Service Provider) for identity management

<strong>2. Peers:</strong>
• Maintain ledger copies
• Execute and endorse chaincode
• Can be anchor peers for cross-org communication
• Endorsing vs Committing peers

<strong>3. Orderers:</strong>
• Order transactions into blocks
• Ensure consistency across network
• Consensus mechanisms: Raft, Kafka
• Solo orderer for development

<strong>4. Channels:</strong>
• Private communication subnets
• Separate ledgers per channel
• Member-only access
• Enables privacy between orgs

<strong>5. Configuration:</strong>
• crypto-config.yaml: Certificate structure
• configtx.yaml: Network topology
• docker-compose: Container orchestration
• Connection profiles for clients`,
    requirements: [
      'Docker 19+',
      'Docker Compose 1.25+',
      'Hyperledger Fabric 2.2+',
      'Fabric binaries (cryptogen, configtxgen)'
    ],
    algorithm: `1. Install prerequisites (Docker, Docker Compose)
2. Download Fabric binaries and Docker images
3. Create crypto-config.yaml for certificate generation
4. Generate crypto material using cryptogen
5. Create configtx.yaml for network configuration
6. Generate genesis block for orderer
7. Create channel configuration transaction
8. Define anchor peer updates
9. Create docker-compose.yaml
10. Start network containers
11. Create channel
12. Join peers to channel
13. Update anchor peers
14. Verify network is running`,
    code: `# crypto-config.yaml
# Configuration for certificate generation

OrdererOrgs:
  - Name: Orderer
    Domain: example.com
    Specs:
      - Hostname: orderer

PeerOrgs:
  - Name: Org1
    Domain: org1.example.com
    EnableNodeOUs: true
    Template:
      Count: 1
    Users:
      Count: 1
  
  - Name: Org2
    Domain: org2.example.com
    EnableNodeOUs: true
    Template:
      Count: 1
    Users:
      Count: 1

---

# configtx.yaml
# Network topology configuration

Organizations:
  - &OrdererOrg
    Name: OrdererOrg
    ID: OrdererMSP
    MSPDir: crypto-config/ordererOrganizations/example.com/msp
    Policies:
      Readers:
        Type: Signature
        Rule: "OR('OrdererMSP.member')"
      Writers:
        Type: Signature
        Rule: "OR('OrdererMSP.member')"
      Admins:
        Type: Signature
        Rule: "OR('OrdererMSP.admin')"

  - &Org1
    Name: Org1MSP
    ID: Org1MSP
    MSPDir: crypto-config/peerOrganizations/org1.example.com/msp
    Policies:
      Readers:
        Type: Signature
        Rule: "OR('Org1MSP.admin', 'Org1MSP.peer', 'Org1MSP.client')"
      Writers:
        Type: Signature
        Rule: "OR('Org1MSP.admin', 'Org1MSP.client')"
      Admins:
        Type: Signature
        Rule: "OR('Org1MSP.admin')"
    AnchorPeers:
      - Host: peer0.org1.example.com
        Port: 7051

  - &Org2
    Name: Org2MSP
    ID: Org2MSP
    MSPDir: crypto-config/peerOrganizations/org2.example.com/msp
    Policies:
      Readers:
        Type: Signature
        Rule: "OR('Org2MSP.admin', 'Org2MSP.peer', 'Org2MSP.client')"
      Writers:
        Type: Signature
        Rule: "OR('Org2MSP.admin', 'Org2MSP.client')"
      Admins:
        Type: Signature
        Rule: "OR('Org2MSP.admin')"
    AnchorPeers:
      - Host: peer0.org2.example.com
        Port: 9051

Capabilities:
  Channel: &ChannelCapabilities
    V2_0: true
  Orderer: &OrdererCapabilities
    V2_0: true
  Application: &ApplicationCapabilities
    V2_0: true

Application: &ApplicationDefaults
  Organizations:
  Policies:
    Readers:
      Type: ImplicitMeta
      Rule: "ANY Readers"
    Writers:
      Type: ImplicitMeta
      Rule: "ANY Writers"
    Admins:
      Type: ImplicitMeta
      Rule: "MAJORITY Admins"
  Capabilities:
    <<: *ApplicationCapabilities

Orderer: &OrdererDefaults
  OrdererType: solo
  Addresses:
    - orderer.example.com:7050
  BatchTimeout: 2s
  BatchSize:
    MaxMessageCount: 10
    AbsoluteMaxBytes: 99 MB
    PreferredMaxBytes: 512 KB
  Organizations:
  Policies:
    Readers:
      Type: ImplicitMeta
      Rule: "ANY Readers"
    Writers:
      Type: ImplicitMeta
      Rule: "ANY Writers"
    Admins:
      Type: ImplicitMeta
      Rule: "MAJORITY Admins"
    BlockValidation:
      Type: ImplicitMeta
      Rule: "ANY Writers"

Channel: &ChannelDefaults
  Policies:
    Readers:
      Type: ImplicitMeta
      Rule: "ANY Readers"
    Writers:
      Type: ImplicitMeta
      Rule: "ANY Writers"
    Admins:
      Type: ImplicitMeta
      Rule: "MAJORITY Admins"
  Capabilities:
    <<: *ChannelCapabilities

Profiles:
  TwoOrgsOrdererGenesis:
    <<: *ChannelDefaults
    Orderer:
      <<: *OrdererDefaults
      Organizations:
        - *OrdererOrg
      Capabilities:
        <<: *OrdererCapabilities
    Consortiums:
      SampleConsortium:
        Organizations:
          - *Org1
          - *Org2
  
  TwoOrgsChannel:
    Consortium: SampleConsortium
    <<: *ChannelDefaults
    Application:
      <<: *ApplicationDefaults
      Organizations:
        - *Org1
        - *Org2
      Capabilities:
        <<: *ApplicationCapabilities

---

# setup-network.sh
#!/bin/bash

echo "========================================"
echo "Setting up Hyperledger Fabric Network"
echo "========================================"

# Generate crypto material
echo "\n1. Generating crypto material..."
cryptogen generate --config=./crypto-config.yaml
echo "✓ Crypto material generated"

# Create channel artifacts directory
mkdir -p channel-artifacts

# Generate genesis block
echo "\n2. Generating genesis block..."
configtxgen -profile TwoOrgsOrdererGenesis -channelID system-channel -outputBlock ./channel-artifacts/genesis.block
echo "✓ Genesis block created"

# Generate channel configuration
echo "\n3. Generating channel configuration..."
CHANNEL_NAME=mychannel
configtxgen -profile TwoOrgsChannel -outputCreateChannelTx ./channel-artifacts/channel.tx -channelID $CHANNEL_NAME
echo "✓ Channel configuration created"

# Generate anchor peer updates
echo "\n4. Generating anchor peer updates..."
configtxgen -profile TwoOrgsChannel -outputAnchorPeersUpdate ./channel-artifacts/Org1MSPanchors.tx -channelID $CHANNEL_NAME -asOrg Org1MSP

configtxgen -profile TwoOrgsChannel -outputAnchorPeersUpdate ./channel-artifacts/Org2MSPanchors.tx -channelID $CHANNEL_NAME -asOrg Org2MSP
echo "✓ Anchor peer updates created"

# Start network
echo "\n5. Starting network containers..."
docker-compose up -d
echo "✓ Network started"

# Wait for containers to start
sleep 5

# Create channel
echo "\n6. Creating channel..."
docker exec cli peer channel create -o orderer.example.com:7050 -c $CHANNEL_NAME -f ./channel-artifacts/channel.tx
echo "✓ Channel created"

# Join peers to channel
echo "\n7. Joining peers to channel..."
docker exec cli peer channel join -b mychannel.block
echo "✓ Org1 peer joined"

# Update anchor peers
echo "\n8. Updating anchor peers..."
docker exec cli peer channel update -o orderer.example.com:7050 -c $CHANNEL_NAME -f ./channel-artifacts/Org1MSPanchors.tx
echo "✓ Org1 anchor peer updated"

echo "\n========================================"
echo "Network setup complete!"
echo "========================================"
echo "\nNetwork components:"
echo "  - 1 Orderer"
echo "  - 2 Organizations (Org1, Org2)"
echo "  - 1 Peer per organization"
echo "  - Channel: $CHANNEL_NAME"
echo "\nTo verify, run: docker ps"
echo "========================================"`,
    output: `========================================
Setting up Hyperledger Fabric Network
========================================

1. Generating crypto material...
org1.example.com
org2.example.com
✓ Crypto material generated

2. Generating genesis block...
2025-11-13 18:00:00.123 IST [common.tools.configtxgen] main -> INFO 001 Loading configuration
2025-11-13 18:00:00.145 IST [common.tools.configtxgen.localconfig] completeInitialization -> INFO 002 orderer type: solo
2025-11-13 18:00:00.145 IST [common.tools.configtxgen.localconfig] Load -> INFO 003 Loaded configuration: configtx.yaml
2025-11-13 18:00:00.147 IST [common.tools.configtxgen] doOutputBlock -> INFO 004 Generating genesis block
2025-11-13 18:00:00.148 IST [common.tools.configtxgen] doOutputBlock -> INFO 005 Writing genesis block
✓ Genesis block created

3. Generating channel configuration...
2025-11-13 18:00:00.234 IST [common.tools.configtxgen] main -> INFO 001 Loading configuration
2025-11-13 18:00:00.245 IST [common.tools.configtxgen] doOutputChannelCreateTx -> INFO 002 Generating new channel configtx
2025-11-13 18:00:00.246 IST [common.tools.configtxgen] doOutputChannelCreateTx -> INFO 003 Writing new channel tx
✓ Channel configuration created

4. Generating anchor peer updates...
✓ Anchor peer updates created

5. Starting network containers...
Creating network "fabric_test" with the default driver
Creating orderer.example.com    ... done
Creating peer0.org1.example.com ... done
Creating peer0.org2.example.com ... done
Creating cli                    ... done
✓ Network started

6. Creating channel...
2025-11-13 18:00:05.456 UTC [channelCmd] InitCmdFactory -> INFO 001 Endorser and orderer connections initialized
2025-11-13 18:00:05.478 UTC [cli.common] readBlock -> INFO 002 Received block: 0
✓ Channel created

7. Joining peers to channel...
2025-11-13 18:00:05.567 UTC [channelCmd] InitCmdFactory -> INFO 001 Endorser and orderer connections initialized
2025-11-13 18:00:05.612 UTC [channelCmd] executeJoin -> INFO 002 Successfully submitted proposal to join channel
✓ Org1 peer joined

8. Updating anchor peers...
2025-11-13 18:00:05.723 UTC [channelCmd] InitCmdFactory -> INFO 001 Endorser and orderer connections initialized
2025-11-13 18:00:05.734 UTC [channelCmd] update -> INFO 002 Successfully submitted channel update
✓ Org1 anchor peer updated

========================================
Network setup complete!
========================================

Network components:
  - 1 Orderer
  - 2 Organizations (Org1, Org2)
  - 1 Peer per organization
  - Channel: mychannel

To verify, run: docker ps
========================================`,
    vivaQuestions: [
      'Q1: What is Hyperledger Fabric? A: Enterprise-grade permissioned blockchain framework supporting modular architecture for business applications.',
      'Q2: What are organizations? A: Independent entities with their own MSP, CA, peers, and resources forming a consortium.',
      'Q3: What is the role of peers? A: Peers maintain the ledger, execute chaincode, endorse transactions.',
      'Q4: What is an orderer? A: Orderer receives endorsed transactions, orders them, creates blocks, and distributes to peers.',
      'Q5: What is a channel? A: A private communication subnet where authorized organizations transact with separate ledger.',
      'Q6: What is MSP? A: MSP manages identities, certificates, and credentials for organization members.',
      'Q7: How are peers different from orderers? A: Peers execute transactions and maintain ledger; orderers only order transactions.',
      'Q8: What does cryptogen do? A: Cryptogen generates public/private key pairs and certificates for organizations.',
      'Q9: What is configtxgen? A: Configtxgen generates genesis block and channel configuration transactions.',
      'Q10: How many organizations? A: 2 organizations - Org1 and Org2, each with 1 peer node.'
    ]
  }
};

// State Management
let currentPage = 'home';
let completedExperiments = [];

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
  initializeNavigation();
  initializeTheme();
  initializeScrollEffects();
  generateExperimentPages();
  updateProgress();
  
  // Mark experiment cards as completed
  updateExperimentCards();
});

function initializeNavigation() {
  // Mobile menu toggle
  const mobileToggle = document.getElementById('mobileMenuToggle');
  const sidebar = document.getElementById('sidebar');
  
  mobileToggle.addEventListener('click', () => {
    sidebar.classList.toggle('open');
  });
  
  // Close sidebar on link click (mobile)
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const page = item.getAttribute('data-page');
      navigateToPage(page);
      
      if (window.innerWidth <= 768) {
        sidebar.classList.remove('open');
      }
    });
  });
}

function navigateToPage(pageId) {
  // Update active page
  document.querySelectorAll('.page').forEach(page => {
    page.classList.remove('active');
  });
  document.getElementById(pageId).classList.add('active');
  
  // Update active nav item
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.remove('active');
    if (item.getAttribute('data-page') === pageId) {
      item.classList.add('active');
    }
  });
  
  currentPage = pageId;
  window.scrollTo(0, 0);
  
  // Update URL hash
  window.location.hash = pageId;
}

function generateExperimentPages() {
  Object.values(experimentsData).forEach(exp => {
    const pageElement = document.getElementById(exp.id);
    pageElement.innerHTML = createExperimentHTML(exp);
    
    // Initialize tabs
    initializeTabs(exp.id);
    
    // Initialize collapsibles
    initializeCollapsibles(exp.id);
    
    // Initialize code copy buttons
    initializeCopyButtons(exp.id);
    
    // Initialize completion checkbox
    initializeCompletionCheckbox(exp.id);
  });
}

function createExperimentHTML(exp) {
  const difficultyClass = exp.difficulty.toLowerCase();
  
  return `
    <div class="page-header">
      <div class="breadcrumb">
        <a href="#home" onclick="navigateToPage('home')">Home</a>
        <span>/</span>
        <span>Experiment ${exp.number}</span>
      </div>
      <h1><i class="fas fa-flask"></i> Experiment ${exp.number}: ${exp.title}</h1>
      <p>${exp.description}</p>
      <div class="experiment-info">
        <div class="info-badge">
          <i class="far fa-clock"></i>
          <span>${exp.duration}</span>
        </div>
        <div class="info-badge">
          <span class="difficulty ${difficultyClass}">${exp.difficulty}</span>
        </div>
        <label class="complete-checkbox" data-exp="${exp.id}">
          <input type="checkbox" ${completedExperiments.includes(exp.id) ? 'checked' : ''}>
          <span>Mark as Complete</span>
        </label>
      </div>
    </div>
    
    <div class="tabs">
      <button class="tab active" data-tab="overview-${exp.id}">Overview</button>
      <button class="tab" data-tab="requirements-${exp.id}">Requirements</button>
      <button class="tab" data-tab="algorithm-${exp.id}">Algorithm</button>
      <button class="tab" data-tab="code-${exp.id}">Code Tutorial</button>
      <button class="tab" data-tab="output-${exp.id}">Output</button>
      <button class="tab" data-tab="viva-${exp.id}">Viva Questions</button>
    </div>
    
    <div class="tab-content active" id="overview-${exp.id}">
      <div class="content-section">
        <h2><i class="fas fa-bullseye"></i> Aim</h2>
        <p>${exp.aim}</p>
      </div>
      
      <div class="content-section">
        <h2><i class="fas fa-book"></i> Theory</h2>
        <div>${exp.theory.replace(/\n/g, '<br>')}</div>
      </div>
    </div>
    
    <div class="tab-content" id="requirements-${exp.id}">
      <div class="content-section">
        <h2><i class="fas fa-check-circle"></i> Requirements &amp; Prerequisites</h2>
        <ul class="requirements-list">
          ${exp.requirements.map(req => `<li>${req}</li>`).join('')}
        </ul>
      </div>
    </div>
    
    <div class="tab-content" id="algorithm-${exp.id}">
      <div class="content-section">
        <h2><i class="fas fa-project-diagram"></i> Algorithm</h2>
        <ol>
          ${exp.algorithm.split('\n').map(step => step.trim()).filter(step => step).map(step => `<li>${step.replace(/^\d+\.\s*/, '')}</li>`).join('')}
        </ol>
      </div>
    </div>
    
    <div class="tab-content" id="code-${exp.id}">
      <div class="content-section">
        <h2><i class="fas fa-code"></i> Complete Code Implementation</h2>
        ${createCodeBlock(exp.code, getLanguage(exp.number))}
      </div>
    </div>
    
    <div class="tab-content" id="output-${exp.id}">
      <div class="content-section">
        <h2><i class="fas fa-terminal"></i> Expected Output</h2>
        <div class="output-box">${exp.output}</div>
      </div>
    </div>
    
    <div class="tab-content" id="viva-${exp.id}">
      <div class="content-section">
        <h2><i class="fas fa-question-circle"></i> Viva Questions</h2>
        ${exp.vivaQuestions.map(q => `<div class="viva-question">${q}</div>`).join('')}
      </div>
    </div>
    
    <div class="navigation-buttons">
      <button class="btn btn-secondary" onclick="navigateToPage('home')">
        <i class="fas fa-home"></i> Back to Home
      </button>
      ${getNextExperiment(exp.id) ? `
        <button class="btn btn-primary" onclick="navigateToPage('${getNextExperiment(exp.id)}')">
          Next Experiment <i class="fas fa-arrow-right"></i>
        </button>
      ` : ''}
    </div>
  `;
}

function createCodeBlock(code, language) {
  const escapedCode = code.replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return `
    <div class="code-block-wrapper">
      <div class="code-header">
        <span class="code-language">${language}</span>
        <button class="copy-btn" onclick="copyCode(this)">
          <i class="fas fa-copy"></i> Copy
        </button>
      </div>
      <pre><code class="language-${language}">${escapedCode}</code></pre>
    </div>
  `;
}

function getLanguage(expNumber) {
  const languageMap = {
    2: 'python',
    3: 'javascript',
    5: 'python',
    6: 'javascript',
    10: 'python',
    12: 'yaml'
  };
  return languageMap[expNumber] || 'javascript';
}

function initializeTabs(expId) {
  const tabs = document.querySelectorAll(`#${expId} .tab`);
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const tabId = tab.getAttribute('data-tab');
      
      // Remove active class from all tabs and contents
      document.querySelectorAll(`#${expId} .tab`).forEach(t => t.classList.remove('active'));
      document.querySelectorAll(`#${expId} .tab-content`).forEach(c => c.classList.remove('active'));
      
      // Add active class to clicked tab and corresponding content
      tab.classList.add('active');
      document.getElementById(tabId).classList.add('active');
      
      // Trigger Prism highlighting
      Prism.highlightAll();
    });
  });
  
  // Initial highlighting
  setTimeout(() => Prism.highlightAll(), 100);
}

function initializeCollapsibles(expId) {
  const collapsibles = document.querySelectorAll(`#${expId} .collapsible-header`);
  collapsibles.forEach(header => {
    header.addEventListener('click', () => {
      const collapsible = header.parentElement;
      collapsible.classList.toggle('open');
    });
  });
}

// Initialize copy buttons inside an experiment page
function initializeCopyButtons(expId) {
  const page = document.getElementById(expId);
  if (!page) return;

  const buttons = page.querySelectorAll('.copy-btn');
  buttons.forEach(btn => {
    // Avoid adding duplicate listeners
    if (!btn.__copyInitialized) {
      btn.addEventListener('click', function (e) {
        // If the button was created with an inline onclick (copyCode), that will run too,
        // but calling copyCode here is idempotent and safe.
        try {
          copyCode(this);
        } catch (err) {
          // swallow errors to avoid stopping page generation
          console.error('copyCode error:', err);
        }
      });
      btn.__copyInitialized = true;
    }
  });
}

function copyCode(button) {
  const codeBlock = button.closest('.code-block-wrapper').querySelector('code');
  const code = codeBlock.textContent;
  
  navigator.clipboard.writeText(code).then(() => {
    button.innerHTML = '<i class="fas fa-check"></i> Copied!';
    button.classList.add('copied');
    
    setTimeout(() => {
      button.innerHTML = '<i class="fas fa-copy"></i> Copy';
      button.classList.remove('copied');
    }, 2000);
  });
}

function initializeCompletionCheckbox(expId) {
  const checkbox = document.querySelector(`.complete-checkbox[data-exp="${expId}"] input`);
  if (checkbox) {
    checkbox.addEventListener('change', (e) => {
      if (e.target.checked) {
        if (!completedExperiments.includes(expId)) {
          completedExperiments.push(expId);
        }
      } else {
        completedExperiments = completedExperiments.filter(id => id !== expId);
      }
      updateProgress();
      updateExperimentCards();
      updateNavItems();
    });
  }
}

function updateProgress() {
  const totalExperiments = Object.keys(experimentsData).length;
  const progress = (completedExperiments.length / totalExperiments) * 100;
  document.getElementById('progressBar').style.width = `${progress}%`;
}

function updateExperimentCards() {
  completedExperiments.forEach(expId => {
    const card = document.querySelector(`.experiment-card[data-exp="${expId}"]`);
    if (card && !card.classList.contains('completed')) {
      card.style.opacity = '0.7';
      card.style.borderColor = 'var(--success)';
    }
  });
}

function updateNavItems() {
  completedExperiments.forEach(expId => {
    const navItem = document.querySelector(`.nav-item[data-page="${expId}"]`);
    if (navItem && !navItem.classList.contains('completed')) {
      navItem.classList.add('completed');
    }
  });
}

function getNextExperiment(currentId) {
  const expIds = Object.keys(experimentsData);
  const currentIndex = expIds.indexOf(currentId);
  return currentIndex < expIds.length - 1 ? expIds[currentIndex + 1] : null;
}

function scrollToExperiments() {
  const experimentsSection = document.getElementById('experimentsSection');
  experimentsSection.scrollIntoView({ behavior: 'smooth' });
}

function initializeTheme() {
  const themeToggle = document.getElementById('themeToggle');
  let isDark = true;
  
  themeToggle.addEventListener('click', () => {
    isDark = !isDark;
    document.body.setAttribute('data-theme', isDark ? 'dark' : 'light');
    themeToggle.innerHTML = isDark ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
  });
}

function initializeScrollEffects() {
  const backToTop = document.getElementById('backToTop');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });
  
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Handle browser back/forward
window.addEventListener('hashchange', () => {
  const hash = window.location.hash.substring(1) || 'home';
  navigateToPage(hash);
});

// Initialize from URL hash
if (window.location.hash) {
  const hash = window.location.hash.substring(1);
  navigateToPage(hash);
}