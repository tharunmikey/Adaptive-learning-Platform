const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("AcademicRecord", function () {
  it("stores and verifies a record hash", async function () {
    const [owner] = await ethers.getSigners();
    const Factory = await ethers.getContractFactory("AcademicRecord");
    const contract = await Factory.deploy();
    const hash = ethers.keccak256(ethers.toUtf8Bytes("student-record"));

    await expect(contract.storeRecord(1, hash)).to.emit(contract, "RecordStored");
    expect(await contract.verifyRecord.staticCall(1, hash)).to.equal(true);
    expect(await contract.verifyRecord.staticCall(1, ethers.ZeroHash)).to.equal(false);
    expect((await contract.getRecord(1))[2]).to.equal(owner.address);
  });
});
