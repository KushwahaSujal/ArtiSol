// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract Marketplace {
    struct Listing {
        address seller;
        uint256 priceWei;
        bool sold;
    }

    struct ListingKey {
        address nftContract;
        uint256 tokenId;
    }

    event Listed(address indexed seller, address indexed nftContract, uint256 indexed tokenId, uint256 priceWei);
    event Purchased(address indexed buyer, address indexed nftContract, uint256 indexed tokenId, uint256 priceWei);

    // key = keccak256(abi.encodePacked(nftContract, tokenId))
    mapping(bytes32 => Listing) private _listings;
    ListingKey[] private _listingKeys;

    function _key(address nftContract, uint256 tokenId) private pure returns (bytes32) {
        return keccak256(abi.encodePacked(nftContract, tokenId));
    }

    function listingCount() external view returns (uint256) {
        return _listingKeys.length;
    }

    function getListingByIndex(uint256 index)
        external
        view
        returns (address nftContract, uint256 tokenId, address seller, uint256 priceWei, bool sold)
    {
        ListingKey memory k = _listingKeys[index];
        nftContract = k.nftContract;
        tokenId = k.tokenId;
        bytes32 key = _key(nftContract, tokenId);
        Listing memory l = _listings[key];
        return (nftContract, tokenId, l.seller, l.priceWei, l.sold);
    }

    function getListing(address nftContract, uint256 tokenId)
        external
        view
        returns (address seller, uint256 priceWei, bool sold)
    {
        Listing memory l = _listings[_key(nftContract, tokenId)];
        return (l.seller, l.priceWei, l.sold);
    }

    function listItem(address nftContract, uint256 tokenId, uint256 priceWei) external {
        require(nftContract != address(0), "NFT_ZERO");
        require(priceWei > 0, "PRICE_ZERO");

        bytes32 key = _key(nftContract, tokenId);
        Listing storage existing = _listings[key];
        require(existing.seller == address(0) || existing.sold, "ALREADY_LISTED");

        _listings[key] = Listing({ seller: msg.sender, priceWei: priceWei, sold: false });
        _listingKeys.push(ListingKey({ nftContract: nftContract, tokenId: tokenId }));

        emit Listed(msg.sender, nftContract, tokenId, priceWei);
    }

    function buyItem(address nftContract, uint256 tokenId) external payable {
        bytes32 key = _key(nftContract, tokenId);
        Listing storage l = _listings[key];

        require(l.seller != address(0), "NOT_LISTED");
        require(!l.sold, "SOLD");
        require(msg.value == l.priceWei, "BAD_VALUE");

        l.sold = true;

        (bool ok, ) = payable(l.seller).call{ value: msg.value }("");
        require(ok, "PAY_FAIL");

        emit Purchased(msg.sender, nftContract, tokenId, msg.value);
    }
}
