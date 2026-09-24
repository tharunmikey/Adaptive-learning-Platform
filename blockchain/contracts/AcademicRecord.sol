// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract AcademicRecord {
    struct Record {
        bytes32 dataHash;
        uint256 timestamp;
        address issuer;
        bool exists;
    }

    mapping(uint256 => Record) private records;
    address public immutable owner;

    event RecordStored(uint256 indexed recordId, bytes32 dataHash, uint256 timestamp, address indexed issuer);
    event RecordVerified(uint256 indexed recordId, bool isValid);

    modifier onlyOwner() {
        require(msg.sender == owner, "only owner");
        _;
    }

    constructor() {
        owner = msg.sender;
    }

    function storeRecord(uint256 recordId, bytes32 dataHash) external onlyOwner {
        require(dataHash != bytes32(0), "empty hash");
        require(!records[recordId].exists, "record exists");
        records[recordId] = Record(dataHash, block.timestamp, msg.sender, true);
        emit RecordStored(recordId, dataHash, block.timestamp, msg.sender);
    }

    function verifyRecord(uint256 recordId, bytes32 dataHash) external returns (bool) {
        bool valid = records[recordId].exists && records[recordId].dataHash == dataHash;
        emit RecordVerified(recordId, valid);
        return valid;
    }

    function getRecord(uint256 recordId) external view returns (bytes32, uint256, address, bool) {
        Record memory record = records[recordId];
        return (record.dataHash, record.timestamp, record.issuer, record.exists);
    }
}
