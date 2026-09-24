const hre = require("hardhat");

async function main() {
  const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
  const AcademicRecord = await hre.ethers.getContractFactory("AcademicRecord");
  const contract = AcademicRecord.attach(contractAddress);

  // Student 7 (Aarav Kumar) Academic Transcript Certificate
  const student7Payload = JSON.stringify({
    studentId: 7,
    enrollmentNumber: "CSE/20/001",
    name: "Aarav Kumar",
    degree: "B.Tech Computer Science and Engineering",
    cgpa: 9.2,
    completionYear: 2026,
    issuingAuthority: "Adaptive Learning Platform Registrar"
  });

  const hashStudent7 = hre.ethers.keccak256(hre.ethers.toUtf8Bytes(student7Payload));
  console.log(`Student 7 Keccak-256 Hash: ${hashStudent7}`);

  // Store record
  const recordId = 101;
  const tx = await contract.storeRecord(recordId, hashStudent7);
  const receipt = await tx.wait();
  console.log(`Record ${recordId} stored in tx: ${receipt.hash}, block: ${receipt.blockNumber}`);

  // Verify record
  const isValid = await contract.verifyRecord.staticCall(recordId, hashStudent7);
  console.log(`Verification result for record ${recordId}: ${isValid ? "AUTHENTIC & VERIFIED" : "TAMPERED"}`);

  // Query record details
  const [dataHash, timestamp, issuer, exists] = await contract.getRecord(recordId);
  console.log(`Stored details: Issuer=${issuer}, Exists=${exists}, Timestamp=${timestamp}`);
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
