
# 🌱 Blockchain-Powered Carbon Credit Trading Platform

A blockchain-based carbon credit registry and peer-to-peer marketplace that simulates the **issuance, ownership, transfer, trading, and permanent retirement of carbon credits** using Solidity smart contracts and Ethereum-compatible blockchain infrastructure.

> ⚠️ **Educational Project Notice**
>
> All carbon credits, project information, verification records, and transactions in this project are **simulated for educational purposes**. They do not represent legally recognized, certified, or officially verified carbon credits.

---

## 📌 Project Overview

Carbon markets require reliable mechanisms for tracking the lifecycle of carbon credits from issuance to ownership transfer and eventual retirement.

This project demonstrates how blockchain technology can provide a **transparent, tamper-resistant, and auditable digital registry** for simulated carbon credits.

The platform uses a Solidity smart contract to maintain:

- Simulated carbon-credit records
- Authorized issuer management
- Credit ownership
- Marketplace listings
- Peer-to-peer purchases
- Direct ownership transfers
- Permanent credit retirement
- Retirement timestamps and reasons
- On-chain platform statistics
- Blockchain event-based audit trails

The system is designed as an **industry-oriented student proof-of-work project** demonstrating practical blockchain development, smart-contract security, marketplace logic, and automated testing.

---

## 🎯 Objectives

The main objectives of the project are:

- Simulate carbon-credit issuance on blockchain
- Maintain transparent ownership records
- Enable peer-to-peer carbon-credit trading
- Prevent unauthorized credit issuance
- Prevent double selling of listed credits
- Prevent transfer of retired credits
- Permanently retire credits on-chain
- Maintain an immutable transaction history through blockchain events
- Demonstrate smart-contract access control
- Demonstrate secure payment handling
- Provide automated smart-contract testing
- Demonstrate blockchain-based sustainability technology

---

## 🏗️ System Architecture

```text
                    ┌─────────────────────────┐
                    │      Web Frontend       │
                    │   React / Web3 UI       │
                    └────────────┬────────────┘
                                 │
                                 │ Ethers.js
                                 ▼
                    ┌─────────────────────────┐
                    │    Wallet / MetaMask    │
                    └────────────┬────────────┘
                                 │
                                 ▼
              ┌────────────────────────────────────┐
              │      CarbonCreditTrading.sol       │
              │                                    │
              │  ┌──────────────────────────────┐  │
              │  │   Issuer Management           │  │
              │  └──────────────────────────────┘  │
              │                                    │
              │  ┌──────────────────────────────┐  │
              │  │   Carbon Credit Registry      │  │
              │  └──────────────────────────────┘  │
              │                                    │
              │  ┌──────────────────────────────┐  │
              │  │   Marketplace                 │  │
              │  └──────────────────────────────┘  │
              │                                    │
              │  ┌──────────────────────────────┐  │
              │  │   Ownership Transfer          │  │
              │  └──────────────────────────────┘  │
              │                                    │
              │  ┌──────────────────────────────┐  │
              │  │   Retirement Registry         │  │
              │  └──────────────────────────────┘  │
              └────────────────────────────────────┘
                                 │
                                 ▼
                    ┌─────────────────────────┐
                    │ Ethereum-Compatible      │
                    │ Blockchain / Local Node  │
                    └─────────────────────────┘
````

---

# 🔄 Credit Lifecycle

Each simulated carbon credit follows a controlled lifecycle:

```text
Simulated Carbon Project
          │
          ▼
   Authorized Issuer
          │
          ▼
   Credit Issuance
          │
          ▼
      ACTIVE
          │
          ├───────────────┐
          │               │
          ▼               ▼
       LISTED         TRANSFERRED
          │               │
          ▼               │
       PURCHASE          │
          │               │
          └───────┬───────┘
                  ▼
               ACTIVE
                  │
                  ▼
              RETIRED
                  │
                  ▼
        Permanently Locked
```

Once a credit reaches the `RETIRED` state, it cannot be transferred, listed, or retired again.

---

# 👥 Platform Actors

| Actor            | Responsibilities                      |
| ---------------- | ------------------------------------- |
| **Admin**        | Manages authorized issuers            |
| **Issuer**       | Creates simulated carbon credits      |
| **Seller**       | Lists owned credits for sale          |
| **Buyer**        | Purchases listed credits              |
| **Credit Owner** | Transfers or retires eligible credits |

### Admin

The administrator is the address that deploys the smart contract.

Only the administrator can authorize or remove issuers.

### Issuer

Authorized issuers can create simulated carbon credits containing project and ownership metadata.

### Seller

A credit owner can list an active credit for sale.

### Buyer

A buyer can purchase a listed credit using simulated/test ETH.

### Credit Owner

The current owner can transfer an eligible credit or permanently retire it.

---

# 🧱 Smart Contract

The core of the platform is:

```text
contracts/
└── CarbonCreditTrading.sol
```

The smart contract is responsible for:

* Issuer authorization
* Credit issuance
* Ownership tracking
* Marketplace listings
* Purchases
* Direct transfers
* Retirement
* Platform analytics
* Event generation
* Access control
* State validation

---

# 📦 Carbon Credit Data Model

Each credit contains:

```solidity
struct CarbonCredit {

    uint256 creditId;

    string projectName;

    string projectType;

    string location;

    uint256 vintageYear;

    uint256 tonnesCO2e;

    address issuer;

    address owner;

    string metadataHash;

    CreditStatus status;

    uint256 createdAt;

    uint256 retiredAt;

    string retirementReason;
}
```

### Fields

| Field              | Description                                  |
| ------------------ | -------------------------------------------- |
| `creditId`         | Unique blockchain identifier                 |
| `projectName`      | Simulated project name                       |
| `projectType`      | Solar, reforestation, renewable energy, etc. |
| `location`         | Simulated project location                   |
| `vintageYear`      | Year associated with the credit              |
| `tonnesCO2e`       | Represented CO₂-equivalent quantity          |
| `issuer`           | Wallet that issued the credit                |
| `owner`            | Current owner                                |
| `metadataHash`     | Reference/hash for project metadata          |
| `status`           | Current lifecycle state                      |
| `createdAt`        | Blockchain creation timestamp                |
| `retiredAt`        | Retirement timestamp                         |
| `retirementReason` | Purpose for retirement                       |

---

# 📊 Credit Status

The smart contract implements the following lifecycle states:

```solidity
enum CreditStatus {
    ACTIVE,
    LISTED,
    TRANSFERRED,
    RETIRED
}
```

### ACTIVE

Credit exists and is owned by a wallet.

### LISTED

Credit is currently available on the marketplace.

### TRANSFERRED

Credit ownership has been directly transferred.

### RETIRED

Credit has permanently been retired and can no longer participate in trading.

---

# 🛒 Marketplace

The marketplace supports peer-to-peer trading using test ETH.

### Listing

```text
Owner
  │
  ▼
listCreditForSale()
  │
  ▼
LISTED
```

### Purchase

```text
Buyer
  │
  ▼
buyCredit()
  │
  ├── Payment → Seller
  │
  └── Ownership → Buyer
```

After a successful purchase:

```text
Seller
  ↓
Buyer
```

The marketplace listing is automatically closed.

---

# 🔥 Carbon Credit Retirement

Retirement represents the permanent removal of a credit from further trading.

```text
ACTIVE
  │
  ▼
retireCredit()
  │
  ▼
RETIRED
```

The contract records:

* Credit ID
* Owner
* CO₂e quantity
* Retirement timestamp
* Retirement reason

A retired credit cannot:

* Be transferred
* Be listed
* Be purchased
* Be retired again

This provides an on-chain retirement record.

---

# 🔐 Smart Contract Security

The project implements several security mechanisms.

### Access Control

Only authorized issuers can issue credits:

```solidity
modifier onlyIssuer()
```

Only the administrator can manage issuers:

```solidity
modifier onlyAdmin()
```

Only the current owner can perform owner-specific actions:

```solidity
modifier onlyOwner(uint256 creditId)
```

---

## Input Validation

The contract validates:

* Issuer addresses
* Owner addresses
* Recipient addresses
* Credit existence
* CO₂e quantity
* Marketplace price
* Listing state
* Ownership
* Retirement state
* Payment amount

---

## Double-Sale Prevention

A marketplace listing becomes inactive after purchase:

```text
LISTED
  │
  ▼
PURCHASE
  │
  ▼
Listing.active = false
```

Therefore, the same listing cannot be purchased twice.

---

## Retired Credit Protection

The smart contract prevents:

```text
RETIRED → TRANSFER
RETIRED → LIST
RETIRED → PURCHASE
RETIRED → RETIRE
```

This enforces the irreversible retirement model.

---

## Checks-Effects-Interactions

The purchase function follows the checks-effects-interactions pattern.

State is updated before the seller payment interaction:

```text
1. Validate purchase
2. Disable listing
3. Update ownership
4. Update credit status
5. Transfer payment
6. Emit event
```

This reduces risks associated with reentrant external calls.

---

# 📡 Blockchain Events

The platform emits events for important state changes.

```solidity
IssuerRegistered
CreditIssued
CreditListed
ListingCancelled
CreditPurchased
CreditTransferred
CreditRetired
```

These events provide an auditable history of platform activity.

Example:

```text
CreditIssued
     ↓
CreditListed
     ↓
CreditPurchased
     ↓
CreditTransferred
     ↓
CreditRetired
```

The event history can be inspected through blockchain development tools and can also be consumed by a frontend.

---

# 📈 Platform Analytics

The smart contract maintains aggregate platform statistics:

```solidity
uint256 public totalCreditsIssued;
uint256 public totalCreditsRetired;

uint256 public totalTonnesIssued;
uint256 public totalTonnesRetired;
```

These values can be used to build a sustainability analytics dashboard.

Example dashboard metrics:

```text
┌───────────────────┐
│ Credits Issued    │
│       25          │
└───────────────────┘

┌───────────────────┐
│ Credits Retired   │
│        8          │
└───────────────────┘

┌───────────────────┐
│ CO₂e Issued       │
│     250 t         │
└───────────────────┘

┌───────────────────┐
│ CO₂e Retired      │
│      80 t         │
└───────────────────┘
```

---

# 🧪 Testing

The smart contract includes an automated Hardhat test suite.

Current test coverage includes:

* Contract deployment
* Admin initialization
* Issuer registration
* Unauthorized issuer registration
* Credit issuance
* Unauthorized issuance
* Zero-tonne rejection
* Marketplace listing
* Unauthorized listing
* Zero-price rejection
* Listing cancellation
* Credit purchase
* Seller payment
* Incorrect payment rejection
* Self-purchase prevention
* Direct ownership transfer
* Unauthorized transfer
* Invalid recipient prevention
* Credit retirement
* Unauthorized retirement
* Retired-credit transfer prevention
* Retired-credit listing prevention
* Double-retirement prevention
* Event verification
* Platform statistics
* Owner portfolio retrieval

### Test Result

```text
31 passing
```

The complete test suite validates the major business rules and security conditions of the smart contract.

---

# ⚙️ Technology Stack

## Blockchain

* Solidity `0.8.28`
* Ethereum-compatible blockchain
* Hardhat `3.x`

## Smart Contract Development

* Solidity
* Hardhat
* Ethers.js
* Mocha
* Chai

## Frontend

* React
* JavaScript
* Ethers.js
* MetaMask
* CSS

## Development Tools

* Visual Studio Code
* Node.js
* npm
* Git
* GitHub

---

# 📁 Project Structure

```text
Blockchain-Carbon-Credit-Trading-Platform/
│
├── contracts/
│   └── CarbonCreditTrading.sol
│
├── scripts/
│   └── deploy.ts
│
├── test/
│   └── CarbonCreditTrading.test.ts
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── main.jsx
│   │   └── components/
│   │
│   └── package.json
│
├── sample_metadata/
│   └── project_001.json
│
├── screenshots/
│
├── reports/
│
├── docs/
│
├── hardhat.config.ts
├── package.json
├── package-lock.json
└── README.md
```

---

# 🚀 Installation

## 1. Clone Repository

```bash
git clone <YOUR-GITHUB-REPOSITORY>
cd Blockchain-Carbon-Credit-Trading-Platform
```

## 2. Install Dependencies

```bash
npm install
```

## 3. Compile Smart Contracts

```bash
npx hardhat build
```

Expected result:

```text
Compiled Solidity files successfully
```

---

# 🧪 Run Tests

Execute:

```bash
npx hardhat test
```

Expected result:

```text
31 passing
```

---

# 🚀 Deploy Locally

Start a local Hardhat blockchain if required:

```bash
npx hardhat node
```

Then deploy using:

```bash
npx hardhat run scripts/deploy.ts --network localhost
```

The deployment script prints:

```text
==========================================
Carbon Credit Trading Platform Deployed
Contract Address: 0x...
==========================================
```

---

# 🖥️ Frontend

The optional Web3 frontend provides a dashboard interface for interacting with the smart contract.

### Issuer Dashboard

Features:

* Connect wallet
* Register issuer
* Enter project information
* Issue carbon credit
* View issued credits

### Marketplace

Features:

* Active listings
* Credit ID
* Project name
* CO₂e quantity
* Price
* Seller
* Buy button

### Portfolio

Features:

* Owned credits
* Credit status
* Transfer
* List for sale
* Cancel listing
* Retirement

### Retirement

Features:

* Credit information
* Retirement status
* Retirement timestamp
* Retirement reason

---

# 🔗 Web3 Interaction

The frontend communicates with the smart contract using:

```text
React
   │
   ▼
Ethers.js
   │
   ▼
MetaMask
   │
   ▼
CarbonCreditTrading.sol
   │
   ▼
Blockchain
```

The frontend does not directly modify blockchain state.

Every state-changing operation requires a blockchain transaction.

---

# 🌐 Simulated Metadata

Example project metadata:

```json
{
  "projectName": "Solar Energy Project",
  "projectType": "Renewable Energy",
  "country": "India",
  "vintageYear": 2026,
  "methodology": "Simulated Renewable Energy Methodology",
  "verificationStatus": "SIMULATED",
  "co2eQuantity": 10,
  "documentHash": "SIMULATED-DOCUMENT-HASH"
}
```

The metadata can be referenced from the smart contract through the `metadataHash` field.

---

# 🛰️ Future IPFS Integration

An advanced version can store project documents and metadata using IPFS.

```text
Project Documents
       │
       ▼
      IPFS
       │
       ▼
   CID / Hash
       │
       ▼
Smart Contract
       │
       ▼
Metadata Reference
```

Only the reference/hash needs to be stored on-chain rather than large documents.

Potential IPFS content:

* Verification documents
* Project methodology
* Project photographs
* Measurement reports
* Sustainability reports
* Project metadata

---

# 📊 Potential Advanced Features

Future versions could introduce:

* ERC-1155 carbon-credit tokenization
* ERC-721 project certificates
* IPFS metadata
* Verifier role
* Multi-signature issuer approval
* Oracle integration
* Carbon-credit pricing analytics
* Retirement certificates
* Project-level dashboards
* Historical transaction explorer
* ESG reporting exports
* Role-based frontend access
* Credit provenance graphs
* Automated retirement certificates
* Cross-marketplace integration
* Layer-2 deployment
* Carbon project verification workflows

---

# 🛡️ Security & Market Integrity Considerations

Blockchain provides a reliable record of transactions, but blockchain alone cannot guarantee the environmental validity of an underlying carbon project.

Important real-world challenges include:

### Double Counting

The same environmental benefit should not be represented by multiple independently tradable credits.

### Fake Issuance

Real systems require trusted verification before credits are issued.

### Unauthorized Issuers

The platform restricts issuance to authorized issuer wallets.

### Double Selling

Active marketplace listings are closed after successful purchase.

### Retirement Integrity

Retired credits cannot return to the marketplace.

### Oracle Problem

Blockchain cannot independently determine whether an off-chain environmental claim is true.

### Off-Chain Verification

Real carbon markets require measurement, reporting, verification, certification, and other trusted processes.

---

# ⚠️ Important Limitation

This project demonstrates the **technical blockchain infrastructure surrounding carbon-credit lifecycle management**.

It does **not** independently verify real-world carbon reductions.

Blockchain can provide:

* Ownership traceability
* Transaction history
* Tamper-resistant records
* Digital settlement
* Retirement records
* Transparent state transitions

However, blockchain cannot by itself prove that a real-world project actually avoided or removed a specific quantity of CO₂.

Real-world carbon markets require external measurement, reporting, verification, certification, and trusted data sources.

Therefore, every credit in this student project is explicitly **SIMULATED**.

---

# 💼 Industry Relevance

The architecture demonstrated by this project can be adapted to sustainability and climate-tech applications such as:

* Carbon marketplaces
* ESG reporting systems
* Renewable-energy projects
* Corporate net-zero programs
* Climate-tech platforms
* Manufacturing sustainability systems
* Aviation sustainability programs
* Logistics emissions management
* Environmental asset registries
* Digital environmental certificates

The project demonstrates how blockchain can act as a **transparent ownership and transaction layer** for digital environmental assets.

---

# 🎓 Learning Outcomes

Through this project, the following concepts are demonstrated:

### Blockchain

Understanding decentralized transaction recording.

### Smart Contracts

Implementing business rules directly on-chain.

### Solidity

Developing Ethereum-compatible smart contracts.

### Access Control

Restricting administrative and issuer operations.

### Tokenization Concepts

Representing environmental assets digitally.

### Ownership Management

Tracking wallet-based asset ownership.

### Marketplace Development

Implementing listing, purchase, and settlement logic.

### Event-Based Auditing

Recording important state changes through blockchain events.

### Security

Applying validation, state restrictions, and checks-effects-interactions.

### Automated Testing

Testing smart-contract functionality and failure conditions.

### Web3 Development

Connecting frontend applications to blockchain wallets and smart contracts.

---

# 🧑‍💻 Development Workflow

```text
Requirement Analysis
        ↓
Smart Contract Architecture
        ↓
Solidity Development
        ↓
Contract Compilation
        ↓
Automated Testing
        ↓
Local Blockchain
        ↓
Deployment
        ↓
Web3 Frontend
        ↓
Wallet Integration
        ↓
Transaction Testing
        ↓
Dashboard & Analytics
        ↓
Documentation
```

---


# 📈 Example Demonstration

A complete demonstration can follow this workflow:

```text
Admin
 │
 ├── Registers Issuer
 │
 ▼
Issuer
 │
 ├── Creates Solar Energy Project
 │
 └── Issues 10 tCO₂e Credit
 │
 ▼
Seller
 │
 ├── Owns Credit #1
 │
 └── Lists Credit
 │
 ▼
Buyer
 │
 ├── Purchases Credit
 │
 └── Becomes New Owner
 │
 ▼
Buyer
 │
 └── Retires Credit
 │
 ▼
Blockchain
 │
 └── Permanent Retirement Record
```

---

# 📜 Example Transaction Lifecycle

```text
Transaction 1
IssuerRegistered
        ↓
Transaction 2
CreditIssued
        ↓
Transaction 3
CreditListed
        ↓
Transaction 4
CreditPurchased
        ↓
Transaction 5
CreditRetired
```

Each transaction generates blockchain data that can be independently inspected on the development network.

---

# 🔮 Future Architecture

```text
                    ┌──────────────────────┐
                    │   Carbon Projects    │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │ Verification Layer  │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │ Blockchain Registry  │
                    └──────────┬───────────┘
                               │
              ┌────────────────┼────────────────┐
              ▼                ▼                ▼
        Marketplace       ESG Dashboard     Retirement
              │                │                │
              └────────────────┼────────────────┘
                               ▼
                         Analytics Layer
```

---

# 📄 Project Disclaimer

This repository is an **educational blockchain project**.

All carbon credits, project information, verification statuses, environmental claims, prices, and transaction scenarios are simulated.

This application is not connected to an official carbon registry and does not issue legally recognized carbon credits.

The project is intended to demonstrate:

* Blockchain development
* Solidity smart contracts
* Web3 application development
* Digital asset lifecycle management
* Marketplace architecture
* Smart-contract security
* Automated testing

---


# ⭐ Project Highlights

```text
✔ Solidity Smart Contract
✔ Ethereum-Compatible Architecture
✔ Authorized Issuer System
✔ Simulated Carbon Credit Registry
✔ Ownership Tracking
✔ Peer-to-Peer Marketplace
✔ Test ETH Settlement
✔ Permanent Retirement
✔ Blockchain Event Logging
✔ Platform Analytics
✔ Access Control
✔ Security Validation
✔ Automated Hardhat Tests
✔ React Web3 Frontend
✔ MetaMask Integration
✔ IPFS-Ready Metadata Architecture
```

---

