export const CONTRACT_ADDRESS = "YOUR_CONTRACT_ADDRESS";

export const CONTRACT_ABI = [
  "function admin() view returns (address)",
  "function totalCreditsIssued() view returns (uint256)",
  "function totalCreditsRetired() view returns (uint256)",
  "function totalTonnesIssued() view returns (uint256)",
  "function totalTonnesRetired() view returns (uint256)",
  "function authorizedIssuers(address) view returns (bool)",
  "function getCreditDetails(uint256) view returns (uint256,string,string,string,uint256,uint256,address,address,string,uint8,uint256,uint256,string)",
  "function getOwnerCredits(address) view returns (uint256[])",
  "function registerIssuer(address,bool)",
  "function issueCarbonCredit(string,string,string,uint256,uint256,address,string) returns (uint256)",
  "function listCreditForSale(uint256,uint256)",
  "function cancelListing(uint256)",
  "function buyCredit(uint256) payable",
  "function transferCredit(uint256,address)",
  "function retireCredit(uint256,string)"
];

export const STATUS = {
  0: "ACTIVE",
  1: "LISTED",
  2: "TRANSFERRED",
  3: "RETIRED"
};