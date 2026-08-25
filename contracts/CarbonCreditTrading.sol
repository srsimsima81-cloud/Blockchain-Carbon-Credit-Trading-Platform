// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

/**
 * @title CarbonCreditTrading
 * @author Student Blockchain Project
 *
 * @notice
 * Educational blockchain-based carbon-credit registry
 * and peer-to-peer marketplace.
 *
 * IMPORTANT:
 * All carbon credits and verification data in this project
 * are SIMULATED and are NOT legally recognized carbon credits.
 */
contract CarbonCreditTrading {

    // ============================================================
    // 1. ADMIN
    // ============================================================

    address public immutable admin;

    // ============================================================
    // 2. CREDIT IDENTIFICATION
    // ============================================================

    uint256 private nextCreditId = 1;

    // ============================================================
    // 3. PLATFORM ANALYTICS
    // ============================================================

    uint256 public totalCreditsIssued;
    uint256 public totalCreditsRetired;

    uint256 public totalTonnesIssued;
    uint256 public totalTonnesRetired;

    // ============================================================
    // 4. CREDIT STATUS
    // ============================================================

    enum CreditStatus {
        ACTIVE,
        LISTED,
        TRANSFERRED,
        RETIRED
    }

    // ============================================================
    // 5. CARBON CREDIT DATA MODEL
    // ============================================================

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

    // ============================================================
    // 6. MARKETPLACE LISTING
    // ============================================================

    struct Listing {

        uint256 creditId;

        address seller;

        uint256 price;

        bool active;
    }

    // ============================================================
    // 7. STORAGE
    // ============================================================

    // Authorized carbon-credit issuers
    mapping(address => bool) public authorizedIssuers;

    // Credit ID → Carbon Credit
    mapping(uint256 => CarbonCredit) private credits;

    // Credit ID → Marketplace listing
    mapping(uint256 => Listing) public listings;

    // Wallet → owned credit IDs
    mapping(address => uint256[]) private ownerCredits;

    // ============================================================
    // 8. EVENTS
    // ============================================================

    event IssuerRegistered(
        address indexed issuer,
        bool status
    );

    event CreditIssued(
        uint256 indexed creditId,
        address indexed issuer,
        address indexed owner,
        uint256 tonnesCO2e
    );

    event CreditListed(
        uint256 indexed creditId,
        address indexed seller,
        uint256 price
    );

    event ListingCancelled(
        uint256 indexed creditId,
        address indexed seller
    );

    event CreditPurchased(
        uint256 indexed creditId,
        address indexed seller,
        address indexed buyer,
        uint256 price
    );

    event CreditTransferred(
        uint256 indexed creditId,
        address indexed from,
        address indexed to
    );

    event CreditRetired(
        uint256 indexed creditId,
        address indexed owner,
        uint256 tonnesCO2e,
        uint256 timestamp,
        string reason
    );

    // ============================================================
    // 9. MODIFIERS
    // ============================================================

    modifier onlyAdmin() {

        require(
            msg.sender == admin,
            "Only admin"
        );

        _;
    }

    modifier onlyIssuer() {

        require(
            authorizedIssuers[msg.sender],
            "Not authorized issuer"
        );

        _;
    }

    modifier creditExists(
        uint256 creditId
    ) {

        require(
            creditId > 0 &&
            creditId < nextCreditId,
            "Credit does not exist"
        );

        _;
    }

    modifier onlyOwner(
        uint256 creditId
    ) {

        require(
            credits[creditId].owner == msg.sender,
            "Not credit owner"
        );

        _;
    }

    // ============================================================
    // 10. CONSTRUCTOR
    // ============================================================

    constructor() {

        admin = msg.sender;
    }

    // ============================================================
    // 11. ISSUER MANAGEMENT
    // ============================================================

    /**
     * @notice Register or remove an authorized issuer.
     * @dev Only the platform administrator can call this.
     */
    function registerIssuer(
        address issuer,
        bool status
    )
        external
        onlyAdmin
    {

        require(
            issuer != address(0),
            "Invalid issuer address"
        );

        authorizedIssuers[issuer] = status;

        emit IssuerRegistered(
            issuer,
            status
        );
    }

    // ============================================================
    // 12. CREDIT ISSUANCE
    // ============================================================

    /**
     * @notice Create a simulated carbon credit.
     *
     * @dev Only authorized issuers can issue credits.
     */
    function issueCarbonCredit(
        string calldata projectName,
        string calldata projectType,
        string calldata location,
        uint256 vintageYear,
        uint256 tonnesCO2e,
        address owner,
        string calldata metadataHash
    )
        external
        onlyIssuer
        returns (uint256)
    {

        require(
            owner != address(0),
            "Invalid owner address"
        );

        require(
            tonnesCO2e > 0,
            "Tonnes must be greater than zero"
        );

        uint256 creditId = nextCreditId;

        nextCreditId++;

        credits[creditId] = CarbonCredit({

            creditId: creditId,

            projectName: projectName,

            projectType: projectType,

            location: location,

            vintageYear: vintageYear,

            tonnesCO2e: tonnesCO2e,

            issuer: msg.sender,

            owner: owner,

            metadataHash: metadataHash,

            status: CreditStatus.ACTIVE,

            createdAt: block.timestamp,

            retiredAt: 0,

            retirementReason: ""
        });

        ownerCredits[owner].push(
            creditId
        );

        totalCreditsIssued++;

        totalTonnesIssued += tonnesCO2e;

        emit CreditIssued(
            creditId,
            msg.sender,
            owner,
            tonnesCO2e
        );

        return creditId;
    }

    // ============================================================
    // 13. CREDIT INFORMATION
    // ============================================================

    /**
     * @notice Get complete credit information.
     */
    function getCreditDetails(
        uint256 creditId
    )
        external
        view
        creditExists(creditId)
        returns (CarbonCredit memory)
    {

        return credits[creditId];
    }

    // ============================================================
    // 14. OWNER PORTFOLIO
    // ============================================================

    /**
     * @notice Return credit IDs associated with a wallet.
     */
    function getOwnerCredits(
        address owner
    )
        external
        view
        returns (uint256[] memory)
    {

        return ownerCredits[owner];
    }

    // ============================================================
    // 15. MARKETPLACE LISTING
    // ============================================================

    /**
     * @notice List an active carbon credit for sale.
     */
    function listCreditForSale(
        uint256 creditId,
        uint256 price
    )
        external
        creditExists(creditId)
        onlyOwner(creditId)
    {

        CarbonCredit storage credit =
            credits[creditId];

        require(
            credit.status != CreditStatus.RETIRED,
            "Retired credit"
        );

        require(
            credit.status == CreditStatus.ACTIVE ||
            credit.status == CreditStatus.TRANSFERRED,
            "Credit unavailable"
        );

        require(
            price > 0,
            "Price must be greater than zero"
        );

        listings[creditId] = Listing({

            creditId: creditId,

            seller: msg.sender,

            price: price,

            active: true
        });

        credit.status =
            CreditStatus.LISTED;

        emit CreditListed(
            creditId,
            msg.sender,
            price
        );
    }

    // ============================================================
    // 16. CANCEL LISTING
    // ============================================================

    function cancelListing(
        uint256 creditId
    )
        external
        creditExists(creditId)
    {

        Listing storage listing =
            listings[creditId];

        require(
            listing.active,
            "Listing inactive"
        );

        require(
            listing.seller == msg.sender,
            "Not listing seller"
        );

        listing.active = false;

        credits[creditId].status =
            CreditStatus.ACTIVE;

        emit ListingCancelled(
            creditId,
            msg.sender
        );
    }

    // ============================================================
    // 17. PURCHASE
    // ============================================================

    /**
     * @notice Purchase a listed credit using simulated/test ETH.
     */
    function buyCredit(
        uint256 creditId
    )
        external
        payable
        creditExists(creditId)
    {

        Listing storage listing =
            listings[creditId];

        require(
            listing.active,
            "Listing inactive"
        );

        require(
            msg.sender != listing.seller,
            "Seller cannot buy own credit"
        );

        require(
            msg.value == listing.price,
            "Incorrect payment"
        );

        CarbonCredit storage credit =
            credits[creditId];

        require(
            credit.status ==
                CreditStatus.LISTED,
            "Credit not listed"
        );

        address seller =
            listing.seller;

        uint256 price =
            listing.price;

        // --------------------------------------------------------
        // EFFECTS
        // --------------------------------------------------------

        listing.active = false;

        credit.owner =
            msg.sender;

        credit.status =
            CreditStatus.ACTIVE;

        // --------------------------------------------------------
        // INTERACTION
        // --------------------------------------------------------

        (bool success, ) =
            payable(seller).call{
                value: price
            }("");

        require(
            success,
            "Payment failed"
        );

        emit CreditPurchased(
            creditId,
            seller,
            msg.sender,
            price
        );
    }

    // ============================================================
    // 18. DIRECT TRANSFER
    // ============================================================

    /**
     * @notice Transfer an active credit to another wallet.
     */
    function transferCredit(
        uint256 creditId,
        address newOwner
    )
        external
        creditExists(creditId)
        onlyOwner(creditId)
    {

        require(
            newOwner != address(0),
            "Invalid recipient"
        );

        CarbonCredit storage credit =
            credits[creditId];

        require(
            credit.status !=
                CreditStatus.RETIRED,
            "Retired credit cannot transfer"
        );

        require(
            credit.status !=
                CreditStatus.LISTED,
            "Cancel listing first"
        );

        address previousOwner =
            credit.owner;

        credit.owner =
            newOwner;

        credit.status =
            CreditStatus.TRANSFERRED;

        ownerCredits[newOwner].push(
            creditId
        );

        emit CreditTransferred(
            creditId,
            previousOwner,
            newOwner
        );
    }

    // ============================================================
    // 19. RETIREMENT
    // ============================================================

    /**
     * @notice Permanently retire a carbon credit.
     *
     * Retired credits cannot be transferred,
     * listed, or reactivated.
     */
    function retireCredit(
        uint256 creditId,
        string calldata reason
    )
        external
        creditExists(creditId)
        onlyOwner(creditId)
    {

        CarbonCredit storage credit =
            credits[creditId];

        require(
            credit.status !=
                CreditStatus.RETIRED,
            "Already retired"
        );

        require(
            credit.status !=
                CreditStatus.LISTED,
            "Cancel listing first"
        );

        credit.status =
            CreditStatus.RETIRED;

        credit.retiredAt =
            block.timestamp;

        credit.retirementReason =
            reason;

        totalCreditsRetired++;

        totalTonnesRetired +=
            credit.tonnesCO2e;

        emit CreditRetired(
            creditId,
            msg.sender,
            credit.tonnesCO2e,
            block.timestamp,
            reason
        );
    }
}