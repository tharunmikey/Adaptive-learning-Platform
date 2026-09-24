# Blockchain - Smart Contracts & Verification

## Overview

Blockchain integration for academic record verification and integrity checking in the Adaptive Learning Platform.

## Status

**Phase**: Phase 5 (TODO) ⏳

## Structure

```
blockchain/
├── contracts/
│   └── AcademicRecord.sol   # Smart contract
├── scripts/
│   ├── deploy.js            # Deployment script
│   └── verify.js            # Verification script
├── test/
│   └── AcademicRecord.test.js
├── hardhat.config.js        # Hardhat configuration
├── .env                     # Environment variables
└── README.md
```

## Technology Stack

- **Hardhat**: Ethereum development framework
- **Solidity**: Smart contract language
- **Web3.js/Ethers.js**: Blockchain interaction
- **Node.js**: Runtime environment

## Getting Started

### Prerequisites

- Node.js 14+
- npm or yarn
- Hardhat installed globally or locally

### Installation

1. Navigate to blockchain folder
2. Initialize Hardhat:
   ```bash
   npm init -y
   npm install --save-dev hardhat @nomicfoundation/hardhat-toolbox
   npx hardhat
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start local network:
   ```bash
   npx hardhat node
   ```

## Phase 5 Tasks

- [ ] Design smart contract for academic records
- [ ] Implement AcademicRecord.sol contract
- [ ] Add deployment script
- [ ] Create verification functions
- [ ] Implement hash storage
- [ ] Setup local test network
- [ ] Write contract tests
- [ ] API integration endpoints
- [ ] Frontend verification interface
- [ ] Security audit

## Smart Contract: AcademicRecord

### Functions

**storeRecord**
```solidity
function storeRecord(uint256 recordId, bytes32 dataHash) public
```
Stores academic record hash on blockchain.

**verifyRecord**
```solidity
function verifyRecord(uint256 recordId, bytes32 dataHash) public view returns (bool)
```
Verifies if stored hash matches provided hash.

**getRecord**
```solidity
function getRecord(uint256 recordId) public view returns (bytes32, uint256, bool)
```
Retrievea record details.

### Events

**RecordStored**
```solidity
event RecordStored(uint256 indexed recordId, bytes32 dataHash, uint256 timestamp)
```

**RecordVerified**
```solidity
event RecordVerified(uint256 indexed recordId, bool isValid)
```

## Deployment

### Local Network

```bash
# Terminal 1: Start Hardhat node
npx hardhat node

# Terminal 2: Deploy contract
npx hardhat run scripts/deploy.js --network localhost
```

### Test Network (Hardhat)

```bash
npx hardhat run scripts/deploy.js --network hardhat
```

### Configuration

Edit `hardhat.config.js`:
```javascript
module.exports = {
  solidity: "0.8.0",
  networks: {
    localhost: {
      url: "http://127.0.0.1:8545",
    },
    testnet: {
      url: process.env.TEST_RPC_URL,
      accounts: [process.env.PRIVATE_KEY],
    },
  },
};
```

## API Integration

### Backend Integration

Spring Boot calls blockchain service:
```
POST /api/blockchain/record
- Store record hash on chain
- Return transaction hash

GET /api/blockchain/verify/{recordId}
- Verify record integrity
- Compare hashes
- Return verification status
```

### Frontend Integration

React component for verification:
```javascript
const verifyRecord = async (recordId, recordData) => {
  const hash = sha256(JSON.stringify(recordData));
  const isValid = await blockchainService.verify(recordId, hash);
  return isValid;
};
```

## Testing

```bash
npx hardhat test
npx hardhat test --grep "verify"
```

Test cases:
- Store record
- Verify valid record
- Reject invalid hash
- Multiple records
- Event emissions

## Security Considerations

- ✅ Access control (require statements)
- ✅ Input validation
- ✅ Overflow protection
- ✅ No hidden state
- ✅ Reentrancy protection

## Data Flow

```
1. Backend generates SHA256 hash of record
2. Calls blockchain service via HTTP
3. Smart contract stores hash
4. Returns transaction hash
5. Backend saves transaction hash to database
6. User can verify anytime with original data
7. Recalculate hash and compare with blockchain
```

## Important Notes

- **Demo Implementation**: Uses local Hardhat network
- **No Private Data**: Only hashes stored on chain
- **Record Integrity**: Verification proves no tampering
- **Immutable Records**: Blockchain provides audit trail

## Limitations

- Local network only (not production-ready)
- No gas optimization
- Simple contract (educational purpose)
- Centralized hash storage

## Future Enhancements

- Deploy to testnet (Sepolia, Goerli)
- Multi-signature verification
- Advanced access control
- Certificate NFTs
- Decentralized storage (IPFS)

## Next Steps

1. Design smart contract
2. Write AcademicRecord.sol
3. Test locally
4. Integrate with backend APIs
5. Create frontend verification
6. Deploy to testnet

**Estimated Duration**: Phase 5 (1 week)
