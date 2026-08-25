import { expect } from "chai";
import { network } from "hardhat";
import { ethers } from "ethers";

describe("CarbonCreditTrading", function () {

  async function getContext() {
    const connection = await network.connect();

    const ethersPlugin = connection.ethers;

    const [admin, issuer, seller, buyer, attacker] =
      await ethersPlugin.getSigners();

    const CarbonCreditTrading =
      await ethersPlugin.getContractFactory(
        "CarbonCreditTrading"
      );

    const platform =
      await CarbonCreditTrading.deploy();

    await platform.waitForDeployment();

    return {
      connection,
      ethersPlugin,
      platform,
      admin,
      issuer,
      seller,
      buyer,
      attacker
    };
  }


  async function setupCredit() {

    const context = await getContext();

    const {
      platform,
      ethersPlugin,
      admin,
      issuer,
      seller,
      buyer,
      attacker
    } = context;

    await platform
      .connect(admin)
      .registerIssuer(
        issuer.address,
        true
      );

    await platform
      .connect(issuer)
      .issueCarbonCredit(
        "Solar Energy Project",
        "Renewable Energy",
        "Kerala, India",
        2026,
        10,
        seller.address,
        "SIM-PROJECT-001"
      );

    return context;
  }


  // ============================================================
  // DEPLOYMENT
  // ============================================================

  it("should deploy the platform", async function () {

    const {
      platform
    } = await getContext();

    expect(
      await platform.getAddress()
    ).to.be.properAddress;
  });


  // ============================================================
  // ADMIN
  // ============================================================

  it("should set deployer as admin", async function () {

    const {
      platform,
      admin
    } = await getContext();

    expect(
      await platform.admin()
    ).to.equal(
      admin.address
    );
  });


  it("admin should register issuer", async function () {

    const {
      platform,
      admin,
      issuer
    } = await getContext();

    await platform
      .connect(admin)
      .registerIssuer(
        issuer.address,
        true
      );

    expect(
      await platform.authorizedIssuers(
        issuer.address
      )
    ).to.equal(true);
  });


  it("non-admin should not register issuer", async function () {

    const {
      platform,
      issuer,
      attacker
    } = await getContext();

    await expect(
      platform
        .connect(attacker)
        .registerIssuer(
          issuer.address,
          true
        )
    ).to.be.revertedWith(
      "Only admin"
    );
  });


  // ============================================================
  // ISSUANCE
  // ============================================================

  it("authorized issuer should issue carbon credit", async function () {

    const {
      platform,
      issuer,
      seller
    } = await setupCredit();

    const credit =
      await platform.getCreditDetails(1);

    expect(
      credit.creditId
    ).to.equal(1);

    expect(
      credit.projectName
    ).to.equal(
      "Solar Energy Project"
    );

    expect(
      credit.projectType
    ).to.equal(
      "Renewable Energy"
    );

    expect(
      credit.location
    ).to.equal(
      "Kerala, India"
    );

    expect(
      credit.vintageYear
    ).to.equal(2026);

    expect(
      credit.tonnesCO2e
    ).to.equal(10);

    expect(
      credit.issuer
    ).to.equal(
      issuer.address
    );

    expect(
      credit.owner
    ).to.equal(
      seller.address
    );

    expect(
      credit.metadataHash
    ).to.equal(
      "SIM-PROJECT-001"
    );
  });


  it("unauthorized user cannot issue credit", async function () {

    const {
      platform,
      attacker,
      seller
    } = await getContext();

    await expect(
      platform
        .connect(attacker)
        .issueCarbonCredit(
          "Fake Project",
          "Solar",
          "India",
          2026,
          10,
          seller.address,
          "FAKE"
        )
    ).to.be.revertedWith(
      "Not authorized issuer"
    );
  });


  it("zero tonnes should be rejected", async function () {

    const {
      platform,
      admin,
      issuer,
      seller
    } = await getContext();

    await platform
      .connect(admin)
      .registerIssuer(
        issuer.address,
        true
      );

    await expect(
      platform
        .connect(issuer)
        .issueCarbonCredit(
          "Invalid Project",
          "Solar",
          "India",
          2026,
          0,
          seller.address,
          "INVALID"
        )
    ).to.be.revertedWith(
      "Tonnes must be greater than zero"
    );
  });


  // ============================================================
  // MARKETPLACE
  // ============================================================

  it("owner should list credit", async function () {

    const {
      platform,
      seller
    } = await setupCredit();

    const price =
      ethers.parseEther("0.1");

    await platform
      .connect(seller)
      .listCreditForSale(
        1,
        price
      );

    const listing =
      await platform.listings(1);

    expect(
      listing.creditId
    ).to.equal(1);

    expect(
      listing.seller
    ).to.equal(
      seller.address
    );

    expect(
      listing.price
    ).to.equal(
      price
    );

    expect(
      listing.active
    ).to.equal(true);
  });


  it("non-owner cannot list credit", async function () {

    const {
      platform,
      attacker
    } = await setupCredit();

    await expect(
      platform
        .connect(attacker)
        .listCreditForSale(
          1,
          ethers.parseEther("0.1")
        )
    ).to.be.revertedWith(
      "Not credit owner"
    );
  });


  it("zero price should be rejected", async function () {

    const {
      platform,
      seller
    } = await setupCredit();

    await expect(
      platform
        .connect(seller)
        .listCreditForSale(
          1,
          0
        )
    ).to.be.revertedWith(
      "Price must be greater than zero"
    );
  });


  it("owner can cancel listing", async function () {

    const {
      platform,
      seller
    } = await setupCredit();

    await platform
      .connect(seller)
      .listCreditForSale(
        1,
        ethers.parseEther("0.1")
      );

    await platform
      .connect(seller)
      .cancelListing(1);

    const listing =
      await platform.listings(1);

    expect(
      listing.active
    ).to.equal(false);
  });


  // ============================================================
  // PURCHASE
  // ============================================================

  it("buyer should purchase credit", async function () {

    const {
      platform,
      seller,
      buyer
    } = await setupCredit();

    const price =
      ethers.parseEther("0.1");

    await platform
      .connect(seller)
      .listCreditForSale(
        1,
        price
      );

    await platform
      .connect(buyer)
      .buyCredit(
        1,
        {
          value: price
        }
      );

    const credit =
      await platform.getCreditDetails(1);

    expect(
      credit.owner
    ).to.equal(
      buyer.address
    );

    const listing =
      await platform.listings(1);

    expect(
      listing.active
    ).to.equal(false);
  });


  it("seller should receive payment", async function () {

    const {
      platform,
      ethersPlugin,
      seller,
      buyer
    } = await setupCredit();

    const price =
      ethers.parseEther("0.1");

    await platform
      .connect(seller)
      .listCreditForSale(
        1,
        price
      );

    const before =
      await ethersPlugin.provider.getBalance(
        seller.address
      );

    await platform
      .connect(buyer)
      .buyCredit(
        1,
        {
          value: price
        }
      );

    const after =
      await ethersPlugin.provider.getBalance(
        seller.address
      );

    expect(
      after - before
    ).to.equal(price);
  });


  it("incorrect payment should fail", async function () {

    const {
      platform,
      seller,
      buyer
    } = await setupCredit();

    const price =
      ethers.parseEther("0.1");

    await platform
      .connect(seller)
      .listCreditForSale(
        1,
        price
      );

    await expect(
      platform
        .connect(buyer)
        .buyCredit(
          1,
          {
            value:
              ethers.parseEther("0.05")
          }
        )
    ).to.be.revertedWith(
      "Incorrect payment"
    );
  });


  it("seller cannot buy own credit", async function () {

    const {
      platform,
      seller
    } = await setupCredit();

    const price =
      ethers.parseEther("0.1");

    await platform
      .connect(seller)
      .listCreditForSale(
        1,
        price
      );

    await expect(
      platform
        .connect(seller)
        .buyCredit(
          1,
          {
            value: price
          }
        )
    ).to.be.revertedWith(
      "Seller cannot buy own credit"
    );
  });


  // ============================================================
  // TRANSFER
  // ============================================================

  it("owner can transfer active credit", async function () {

    const {
      platform,
      seller,
      buyer
    } = await setupCredit();

    await platform
      .connect(seller)
      .transferCredit(
        1,
        buyer.address
      );

    const credit =
      await platform.getCreditDetails(1);

    expect(
      credit.owner
    ).to.equal(
      buyer.address
    );
  });


  it("non-owner cannot transfer credit", async function () {

    const {
      platform,
      attacker,
      buyer
    } = await setupCredit();

    await expect(
      platform
        .connect(attacker)
        .transferCredit(
          1,
          buyer.address
        )
    ).to.be.revertedWith(
      "Not credit owner"
    );
  });


  it("zero address transfer should fail", async function () {

    const {
      platform,
      seller
    } = await setupCredit();

    await expect(
      platform
        .connect(seller)
        .transferCredit(
          1,
          ethers.ZeroAddress
        )
    ).to.be.revertedWith(
      "Invalid recipient"
    );
  });


  // ============================================================
  // RETIREMENT
  // ============================================================

  it("owner can retire credit", async function () {

    const {
      platform,
      seller
    } = await setupCredit();

    await platform
      .connect(seller)
      .retireCredit(
        1,
        "Corporate sustainability retirement"
      );

    const credit =
      await platform.getCreditDetails(1);

    expect(
      credit.status
    ).to.equal(3);

    expect(
      credit.retiredAt
    ).to.be.greaterThan(0);

    expect(
      credit.retirementReason
    ).to.equal(
      "Corporate sustainability retirement"
    );
  });


  it("non-owner cannot retire credit", async function () {

    const {
      platform,
      attacker
    } = await setupCredit();

    await expect(
      platform
        .connect(attacker)
        .retireCredit(
          1,
          "Unauthorized"
        )
    ).to.be.revertedWith(
      "Not credit owner"
    );
  });


  it("retired credit cannot transfer", async function () {

    const {
      platform,
      seller,
      buyer
    } = await setupCredit();

    await platform
      .connect(seller)
      .retireCredit(
        1,
        "Permanent retirement"
      );

    await expect(
      platform
        .connect(seller)
        .transferCredit(
          1,
          buyer.address
        )
    ).to.be.revertedWith(
      "Retired credit cannot transfer"
    );
  });


  it("retired credit cannot be listed", async function () {

    const {
      platform,
      seller
    } = await setupCredit();

    await platform
      .connect(seller)
      .retireCredit(
        1,
        "Permanent retirement"
      );

    await expect(
      platform
        .connect(seller)
        .listCreditForSale(
          1,
          ethers.parseEther("0.1")
        )
    ).to.be.revertedWith(
      "Retired credit"
    );
  });


  it("credit cannot be retired twice", async function () {

    const {
      platform,
      seller
    } = await setupCredit();

    await platform
      .connect(seller)
      .retireCredit(
        1,
        "First retirement"
      );

    await expect(
      platform
        .connect(seller)
        .retireCredit(
          1,
          "Second retirement"
        )
    ).to.be.revertedWith(
      "Already retired"
    );
  });


  // ============================================================
  // EVENTS
  // ============================================================

  it("should emit IssuerRegistered", async function () {

    const {
      platform,
      admin,
      issuer
    } = await getContext();

    await expect(
      platform
        .connect(admin)
        .registerIssuer(
          issuer.address,
          true
        )
    ).to.emit(
      platform,
      "IssuerRegistered"
    );
  });


  it("should emit CreditIssued", async function () {

    const {
      platform,
      admin,
      issuer,
      seller
    } = await getContext();

    await platform
      .connect(admin)
      .registerIssuer(
        issuer.address,
        true
      );

    await expect(
      platform
        .connect(issuer)
        .issueCarbonCredit(
          "Wind Energy Project",
          "Renewable Energy",
          "Kerala, India",
          2026,
          20,
          seller.address,
          "SIM-PROJECT-002"
        )
    ).to.emit(
      platform,
      "CreditIssued"
    );
  });


  it("should emit CreditListed", async function () {

    const {
      platform,
      seller
    } = await setupCredit();

    await expect(
      platform
        .connect(seller)
        .listCreditForSale(
          1,
          ethers.parseEther("0.1")
        )
    ).to.emit(
      platform,
      "CreditListed"
    );
  });


  it("should emit CreditPurchased", async function () {

    const {
      platform,
      seller,
      buyer
    } = await setupCredit();

    const price =
      ethers.parseEther("0.1");

    await platform
      .connect(seller)
      .listCreditForSale(
        1,
        price
      );

    await expect(
      platform
        .connect(buyer)
        .buyCredit(
          1,
          {
            value: price
          }
        )
    ).to.emit(
      platform,
      "CreditPurchased"
    );
  });


  it("should emit CreditTransferred", async function () {

    const {
      platform,
      seller,
      buyer
    } = await setupCredit();

    await expect(
      platform
        .connect(seller)
        .transferCredit(
          1,
          buyer.address
        )
    ).to.emit(
      platform,
      "CreditTransferred"
    );
  });


  it("should emit CreditRetired", async function () {

    const {
      platform,
      seller
    } = await setupCredit();

    await expect(
      platform
        .connect(seller)
        .retireCredit(
          1,
          "Corporate retirement"
        )
    ).to.emit(
      platform,
      "CreditRetired"
    );
  });


  // ============================================================
  // ANALYTICS
  // ============================================================

  it("should maintain platform statistics", async function () {

    const {
      platform
    } = await setupCredit();

    expect(
      await platform.totalCreditsIssued()
    ).to.equal(1);

    expect(
      await platform.totalTonnesIssued()
    ).to.equal(10);

    expect(
      await platform.totalCreditsRetired()
    ).to.equal(0);

    expect(
      await platform.totalTonnesRetired()
    ).to.equal(0);
  });


  // ============================================================
  // PORTFOLIO
  // ============================================================

  it("should return owner credit IDs", async function () {

    const {
      platform,
      seller
    } = await setupCredit();

    const credits =
      await platform.getOwnerCredits(
        seller.address
      );

    expect(
      credits.length
    ).to.equal(1);

    expect(
      credits[0]
    ).to.equal(1);
  });

});