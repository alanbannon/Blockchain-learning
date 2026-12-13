const handbookNotes = [
  [
    [
      "A conventional database can be copied, too. What distinguishes a distributed ledger is how independent participants validate and synchronise changes. A blockchain is one kind of distributed ledger, not a synonym for every shared database. A reliable operator may make an ordinary database simpler.",
      "Three suppliers each hold a copy of a delivery record. If one reports 12 crates and the others report 10, copies alone do not resolve the disagreement.",
      "What else is required besides copies?",
      "Rules for validating and agreeing on updates."
    ],
    [
      "A block contains data and a commitment to earlier history. A hash acts like a fingerprint of the bytes used to compute it. Linking the next block to the previous hash makes a change detectable; actual block formats differ by protocol.",
      "Block A records a delivery; block B includes A’s hash. Editing A changes its hash, leaving B pointing to the old value.",
      "Why does B become inconsistent after A changes?",
      "Its previous-hash reference no longer matches A."
    ],
    [
      "SHA-256 maps arbitrary bytes to 256 bits, normally displayed as 64 hexadecimal characters. The same bytes give the same result. Finding a matching different input or reversing a high-entropy input is computationally infeasible, but hashing a guessable secret does not make it private.",
      "Hash 'Invoice 100' and 'Invoice 101'. A one-character change generally produces an unrelated-looking digest.",
      "Is a hash a way of encrypting a message for later decryption?",
      "No. It is a one-way digest, not reversible encryption."
    ],
    [
      "Tamper evidence depends on comparing against a trusted commitment or accepted history. Someone controlling a private copy can recompute every hash. They cannot thereby make the rest of a properly functioning network accept the replacement.",
      "Change the quantity in an early block. Rebuild the whole chain: it can look internally valid again, even though its history differs.",
      "Why is rebuilding not proof of authenticity?",
      "Internal consistency does not establish which history was accepted."
    ],
    [
      "Consensus protocols coordinate agreement despite delays, competing proposals and possible malicious participants. Validation rules decide what is allowed; selection or finality rules decide which valid history is accepted. A simple majority vote is only a teaching model.",
      "Five fictional nodes vote on histories A and B. Three choose A. Real networks do not necessarily count one computer as one vote.",
      "Does a majority in the toy lab prove Bitcoin works by node-count voting?",
      "No. Bitcoin selects valid history using cumulative proof of work."
    ],
    [
      "Permissioned designs identify or approve some participants, which can simplify governance but concentrates trust. Permissionless designs allow participation subject to protocol rules. Reading and writing permissions can differ.",
      "A consortium of banks permits approved validators but may expose selected records to customers.",
      "Name one trade-off of a permissioned ledger.",
      "Known participants simplify accountability but require trust in admission and governance."
    ]
  ],
  [
    [
      "Bitcoin's supply rules limit eventual issuance to approximately 21 million BTC. The block subsidy decreases every 210,000 blocks; transaction fees are separate. Scarcity alone does not establish demand or investment value.",
      "If a hypothetical subsidy is 8 units before a halving, it becomes 4 afterwards; existing holdings do not change.",
      "Does a halving halve a holder’s balance?",
      "No. It reduces new subsidy issuance."
    ],
    [
      "A wallet tracks spendable outputs, not a single balance entry in Bitcoin's ledger. An input references an earlier output, and a valid transaction creates new outputs. The difference between input and output totals is the fee.",
      "Input 12 units; recipient 8; change 3.5. Fee = 0.5 units.",
      "Input 10, payment 6, fee 0.2. What change is needed?",
      "3.8 units."
    ],
    [
      "Proof of work searches for a hash below a target. Changing a nonce or other candidate header data generates new attempts. There is no reliable shortcut to predicting a successful cryptographic hash.",
      "A toy target requiring one leading hex zero succeeds on about one in 16 random hashes.",
      "Why can a miner try many nonces?",
      "Each changes the candidate header and gives another chance of meeting the target."
    ],
    [
      "Lower numerical targets are harder to meet. The toy leading-zero model approximates this: each extra hex zero multiplies expected attempts by 16. Bitcoin adjusts its target periodically to maintain its intended average block interval.",
      "One hex zero: expected 16 attempts. Two: 256. Random trials may take more or less than average.",
      "How many attempts are expected for three leading hex zeros?",
      "16³ = 4,096."
    ],
    [
      "A transaction gains a confirmation when included in a block and further confirmations as later blocks build on it. Competing valid histories can reorganise recent blocks. Confirmation policies depend on risk; no universal number guarantees irreversibility.",
      "A transaction in block 100 has three confirmations once block 102 is accepted on top of it.",
      "Why might a recipient wait for further confirmations?",
      "They reduce the chance that the transaction disappears in a reorganisation."
    ],
    [
      "A mempool is a node's local collection of unconfirmed transactions; different nodes can have different pools. Miners usually weigh fees against transaction size or weight. Congestion can make inclusion expensive or slow.",
      "A 200-vbyte transaction paying 1,000 satoshis offers 5 sat/vbyte; a 100-vbyte transaction paying 800 offers 8 sat/vbyte.",
      "Which has the higher fee rate?",
      "The 100-vbyte transaction, at 8 sat/vbyte."
    ]
  ],
  [
    [
      "Ethereum tracks state, including account balances, nonces and contract storage. A transaction changes state under execution rules. Contract code and externally controlled accounts have different roles; newer account features can blur the simple distinction.",
      "A demo account with 10 ETH sends 2 ETH and pays a 0.01 ETH fee. Its remaining balance is 7.99 ETH.",
      "What information does the account model maintain directly?",
      "Account state, including balances and other protocol-defined fields."
    ],
    [
      "A smart contract is executable code at an address. It runs when invoked, subject to network rules and gas. It does not independently know real-world facts or automatically constitute a legally enforceable agreement.",
      "A ticket contract can check whether a token has been issued before allowing a transfer, but cannot determine whether a concert really occurred without external information.",
      "Can code alone verify an off-chain event?",
      "No. It needs a trustworthy external input or evidence."
    ],
    [
      "Gas measures computational and storage work. The transaction fee depends on gas used and the effective gas price. The gas limit bounds expenditure; failed execution can still consume fees.",
      "21,000 gas at 20 gwei per gas = 420,000 gwei = 0.00042 ETH, assuming that effective price.",
      "Why can a failed contract call cost money?",
      "Network resources were used even though execution reverted."
    ],
    [
      "Proof of stake uses locked economic value and protocol rules to select and reward validators. Misbehaviour may incur penalties, including slashing for specified offences. It is not simply a vote by number of people or a guarantee of decentralisation.",
      "A validator signs conflicting messages prohibited by the protocol; evidence may trigger slashing.",
      "What replaces competitive mining as the main economic security mechanism in Ethereum?",
      "Staked capital, validator duties and penalties."
    ],
    [
      "Validators propose or attest to blocks; nodes independently verify protocol rules. Ethereum finality relies on stake-weighted checkpoint agreement. Temporary delays in finality are possible. The toy voting lab is an analogy, not an Ethereum simulator.",
      "A block can be visible before its checkpoint becomes final. A cautious application distinguishes inclusion from finality.",
      "Are inclusion and finality identical?",
      "No. Finality is a stronger protocol-level assurance."
    ],
    [
      "Contracts may contain bugs, unsafe upgrade powers, manipulated inputs or economic weaknesses. Audits help but cannot prove safety. Understand who can change code, pause it or control funds.",
      "A lending contract has an administrator who can replace its logic. The trust model includes that administrator.",
      "What should you examine besides whether code was audited?",
      "Upgrade authority, permissions, dependencies, incentives and failure modes."
    ]
  ],
  [
    [
      "A wallet manages keys or access to signing authority; coins are represented in ledger state. Addresses identify destinations under a particular network's rules. The same-looking address on different networks does not mean a service supports both.",
      "A user sends a token to an address on the wrong network; the intended service may not credit it.",
      "What must you verify in addition to the destination address?",
      "Network, asset and recipient support."
    ],
    [
      "A private key enables signatures; a corresponding public key allows verification. Addresses are derived according to protocol-specific rules. Signing does not reveal the private key when correctly implemented.",
      "A signed payment authorises a transfer. Nodes verify the signature before accepting the transaction.",
      "Should a recipient need your private key?",
      "No. Keep signing secrets private."
    ],
    [
      "Many wallets derive keys from a recovery phrase. Anyone obtaining the phrase may recover the wallet and spend assets. Not every wallet uses the same backup method. Never enter real phrases into this course.",
      "A phone is lost; a correctly backed-up compatible wallet can be restored without the original phone.",
      "What is the danger of sharing a recovery phrase with supposed support?",
      "It can give them control of the wallet."
    ],
    [
      "Custodial services control keys on behalf of users; self-custody places responsibility for signing and recovery on the user. Both models have risks, including provider failure or personal key loss.",
      "An exchange account can be frozen by the operator; a self-custody wallet may be unrecoverable if backups are lost.",
      "Who normally controls keys in a custodial exchange account?",
      "The provider, not the customer directly."
    ],
    [
      "Check destination, network, token contract, amount, decimals and fee before authorising. For unfamiliar recipients independently verify the address and use a small test where appropriate. A test does not guarantee future safety.",
      "The virtual wallet has 100 units. A payment of 20 and fee of 1 reduces the sender to 79.",
      "If a sender has 10 and a transfer plus fee costs 11, what should happen?",
      "Reject it for insufficient balance."
    ],
    [
      "A token approval can authorise a contract to spend tokens later. Some signed messages, such as permits, can create spending rights without an immediate transfer. Read both scope and expiry; reject unfamiliar requests.",
      "A website requests unlimited allowance for a token when only a small transaction is expected.",
      "Why can an approval be dangerous without an immediate outgoing transfer?",
      "It may allow the spender to move tokens later."
    ]
  ],
  [
    [
      "A centralised exchange maintains accounts and often an internal trading ledger. Deposits and withdrawals may settle on-chain; trades may not. Users face custody, solvency, operational and regulatory risks.",
      "Two customers trade within one platform without a separate blockchain transfer for each fill.",
      "Does an exchange trade always create an on-chain transaction?",
      "No. Many trades settle internally."
    ],
    [
      "A decentralised exchange can use contracts to trade assets, either via an AMM or other market mechanisms. Front ends, routers and admin controls may introduce additional dependencies.",
      "A pool exchanges token X for token Y according to reserves and fee rules; a wallet signs the transaction.",
      "What remains a risk even when a DEX is non-custodial?",
      "Contract, interface, liquidity and transaction risks."
    ],
    [
      "An order book lists buy bids and sell asks. A marketable order crosses available prices; a limit order restricts execution price but may remain unfilled. The spread is best ask minus best bid.",
      "Best bid 99, best ask 101. The spread is 2. A market buy may pay 101 or more for larger size.",
      "What is the spread if bid is 49 and ask is 51?",
      "2 price units."
    ],
    [
      "Liquidity is the ability to transact without excessive price impact. Depth describes quantities available near current prices. Trading volume is related but is not the same as executable depth.",
      "A market with only 2 units offered near £10 can move sharply when a buyer needs 50 units.",
      "Why can a low-liquidity token show a large price move?",
      "A modest order may consume available liquidity at nearby prices."
    ],
    [
      "Price impact is movement caused by your trade; slippage is the difference between expected and realised execution, which can also reflect intervening market changes. Limits protect against excessive slippage but may cause failure.",
      "Expected output 100 tokens, minimum output 98. If only 97 is available, a properly enforced minimum rejects the trade.",
      "Does setting a slippage limit guarantee execution?",
      "No. It sets a boundary; execution may fail."
    ],
    [
      "Trading carries market, liquidity, operational and counterparty risks. Settlement is the final exchange of obligations or assets under the relevant system; price display is not settlement. Crypto losses can be substantial.",
      "A quote shows a profit, but a withdrawal is suspended. The displayed amount cannot yet be accessed.",
      "Name two risks unrelated to predicting price.",
      "Custody failure and inability to execute or withdraw, for example."
    ]
  ],
  [
    [
      "Fungible units of the same token class are interchangeable for accounting purposes. A token contract defines balances, transfers and supply behaviour. A token is not necessarily a claim on external assets.",
      "Ten units of a standard interchangeable token can be split into transfers of three and seven.",
      "Does fungibility guarantee that a token has monetary value?",
      "No. It describes interchangeability, not value."
    ],
    [
      "An NFT typically has a distinct token identifier within a contract. Its identity depends on chain, contract and ID, not only a picture. Multiple NFTs may reference identical images.",
      "Two tokens both display a photograph but have different IDs. They are distinct records.",
      "Does owning an NFT automatically mean owning copyright in its image?",
      "No. Rights depend on applicable law and agreements."
    ],
    [
      "Minting creates token units or identifiers according to contract rules; burning removes units or makes them unspendable under those rules. Check who can mint, how supply is capped and whether privileges can change.",
      "A token contract permits an administrator to mint more units. An advertised current supply is not necessarily a permanent cap.",
      "What determines whether additional tokens can be minted?",
      "Contract and governance rules."
    ],
    [
      "Metadata describes a token, often via a URI pointing outside the blockchain. Content-addressed storage can help detect changed bytes but requires continued availability. A web server can disappear or modify content.",
      "A token links to an image on a server that shuts down. The token may persist while its image is unavailable.",
      "Does on-chain token existence guarantee off-chain image availability?",
      "No."
    ],
    [
      "Tokenisation represents a claim, entitlement or record digitally. For a physical asset, the connection depends on legal arrangements, custody, enforcement and accurate data. Fractional tokens need not confer fractional legal title.",
      "A company owns a building and issues tokens representing contractual income rights; the land registry still names the company.",
      "What must link a token to enforceable ownership or income rights?",
      "A valid legal and operational arrangement."
    ],
    [
      "An artwork's file hash can help check whether exact bytes match a recorded commitment. It cannot independently establish authorship, authenticity, possession or physical condition. A trusted issuer and evidence trail matter.",
      "A certificate records a photograph's hash and issuer ID. An altered copy yields a different digest; the genuine artist still needs verification.",
      "What does a matching file hash establish?",
      "That the checked bytes match the commitment, subject to the hash's security."
    ]
  ],
  [
    [
      "DeFi lending contracts accept deposits and may allow borrowing against collateral. Rates and available liquidity vary. There may be smart contract, oracle and liquidation risks; yields are not guaranteed.",
      "Deposit fictional collateral worth £150 and borrow £75. The debt remains even if collateral price falls.",
      "Why can borrowing against crypto become risky when prices fall?",
      "The collateral may no longer meet the required coverage."
    ],
    [
      "Collateral ratio = collateral value / debt value × 100%. Loan-to-value is its inverse expressed as a percentage. Thresholds vary by protocol and asset. Interest can change debt over time.",
      "Collateral £200, debt £100 gives a 200% ratio and 50% LTV.",
      "Collateral £150, debt £100: what is the ratio?",
      "150%."
    ],
    [
      "Liquidation can occur when a protocol's health or collateral condition crosses its threshold. Liquidators may repay debt and receive collateral plus an incentive. Exact outcomes depend on rules, prices and fees.",
      "With debt £100 and minimum ratio 150%, collateral falling from £180 to £140 breaches the simplified threshold.",
      "What collateral value corresponds to a 150% ratio for £80 debt?",
      "£120."
    ],
    [
      "Liquidity pools hold assets for trades or other operations. A liquidity provider earns a claim on a share of pool assets and may receive fees. Pool value and composition change.",
      "A £100 contribution to a £1,000 pool represents 10% of its value immediately, ignoring other changes.",
      "Does a pool share guarantee the original deposited amounts on withdrawal?",
      "No. Reserve composition and prices may change."
    ],
    [
      "A simple constant-product AMM uses x × y = k before fees. Adding x causes y to leave, changing the reserve ratio and price. Actual protocols can use concentrated liquidity or other formulas.",
      "Pool starts with x=100, y=100. Add 25 x without fees: new y=10,000/125=80, so output 20 y.",
      "With x=100 and y=200, add 100 x without fees. What is y output?",
      "100 y (new y=100)."
    ],
    [
      "Impermanent loss compares LP value against simply holding the same initial assets. For a full-range 50/50 constant-product pool, ignoring fees, the relative factor is 2√r/(1+r). Fees may offset loss but are not guaranteed.",
      "If relative price doubles, r=2, the factor is about 0.9428, or 5.72% below holding.",
      "Can a provider lose relative to holding even if total fiat value rises?",
      "Yes. The comparison is with the holding alternative."
    ]
  ],
  [
    [
      "A stablecoin targets a reference value, but a peg is not a guarantee. Redemption rights, liquidity, confidence, collateral and market structure influence prices. A token can trade above or below its target.",
      "A token targets £1 but sells for £0.96 when redemption becomes uncertain.",
      "Does a stablecoin label mean it cannot lose value?",
      "No. Pegs can break."
    ],
    [
      "Reserve-backed issuers hold assets intended to support liabilities. Assess reserve quality, liquidity, custody, legal redemption rights and reporting. A reserve attestation differs from a comprehensive audit.",
      "100 tokens outstanding; liquid reserves 80 and other assets 20. Immediate redemption of 90 can stress the issuer.",
      "Why do asset liquidity and redemption terms matter even with nominal full backing?",
      "Reserves may not be available when holders request redemption."
    ],
    [
      "Crypto-collateralised stablecoins use volatile assets and rules such as overcollateralisation and liquidation. Oracles and auction or liquidation mechanisms must work under stress.",
      "£150 collateral backs £100 debt. A 40% price fall leaves £90 collateral, before any intervention.",
      "Why is overcollateralisation used?",
      "To provide a buffer against collateral price declines."
    ],
    [
      "Algorithmic mechanisms may adjust supply or incentives to influence price. Some rely on another token, arbitrage or confidence rather than sufficient external reserves. Feedback loops can amplify losses in a crisis.",
      "A shrinking demand for a stablecoin puts pressure on its linked support token; reduced support can worsen demand.",
      "Can an algorithm guarantee redemption at the target price?",
      "No. Incentives and markets can fail."
    ],
    [
      "A retail CBDC is digital central bank money intended for broad public use, rather than a privately issued stablecoin. Designs vary in access, privacy and intermediaries. Blockchain and gold backing are not requirements.",
      "A hypothetical central bank issues digital units redeemable at par with its currency, accessible through payment providers.",
      "Whose liability is a CBDC?",
      "The issuing central bank's."
    ],
    [
      "Wholesale CBDCs are intended for eligible financial institutions, often to support interbank or securities settlement. They may use new ledger designs or build on existing central bank systems.",
      "Two banks settle a securities trade using digital central bank money instead of transferring a privately issued token.",
      "Who is the typical intended user of wholesale CBDC?",
      "Eligible financial institutions, not the general public."
    ]
  ],
  [
    [
      "Phishing exploits trust through fake messages, websites or support. Verify domains independently, avoid unsolicited links, and never share wallet secrets. A polished interface is not proof of legitimacy.",
      "An email claims your wallet will be locked unless you enter a recovery phrase.",
      "What should you do?",
      "Do not enter it; verify independently through the official source."
    ],
    [
      "Guaranteed high returns, pressure to act, celebrity impersonation and requests for extra release fees are warning signs. Fraudsters may show fabricated balances. Independently verify operators and claims.",
      "A stranger promises 5% daily risk-free returns and demands a fee to withdraw apparent gains.",
      "Is a displayed balance proof that the investment exists?",
      "No. It may be fabricated."
    ],
    [
      "Approvals and signed permits can give a third party spending authority. A malicious request may appear harmless. Check spender, scope and network; avoid signing unclear messages.",
      "A fake giveaway requests an unlimited token allowance.",
      "What is the safer action?",
      "Reject the request and verify the service independently."
    ],
    [
      "Address poisoning and clipboard substitution can exploit partial address checking. Confirm the complete address through an independently trusted channel and verify network and asset. Do not rely on recent history alone.",
      "Two addresses share the same first and last characters but differ in the middle.",
      "Is matching the first and last four characters sufficient?",
      "No. Verify the entire intended address."
    ],
    [
      "Backups should match the wallet's recovery method and be protected against loss and unauthorised access. Test recovery safely using a separate dummy wallet before trusting a procedure. Do not put secrets in ordinary cloud notes.",
      "A fictional wallet has two protected offline backups in separate locations.",
      "Why separate backup locations?",
      "To reduce the chance one incident destroys every copy, while protecting both."
    ],
    [
      "If compromise is suspected, stop interacting with suspicious sites, preserve evidence and use a trusted clean device and official guidance. Revoking approvals may help if keys remain safe; it cannot fix an exposed recovery phrase.",
      "A wallet seed phrase has been disclosed to a stranger.",
      "Does revoking one token approval make the leaked seed safe?",
      "No. The underlying signing authority remains compromised."
    ]
  ],
  [
    [
      "A dapp combines a user interface with decentralised components, commonly contracts. Hosting, indexing, RPC services and administration can remain centralised. Evaluate the whole system, not just its label.",
      "A dapp's contracts continue to exist after its website goes offline, but many users lose convenient access.",
      "What else matters besides on-chain code?",
      "Interface, infrastructure, governance and data dependencies."
    ],
    [
      "A DAO coordinates collective decisions through rules, voting and execution arrangements. Voting power may be token-weighted, delegated or otherwise allocated. Concentration, turnout and off-chain influence affect governance.",
      "A DAO has 1,000 voting tokens, but one participant controls 600.",
      "Does the number of token holders guarantee democratic governance?",
      "No. Voting power and participation matter."
    ],
    [
      "Oracles supply external information to contracts. Data sources, reporting, aggregation and incentives affect reliability. A contract can faithfully execute on incorrect oracle data.",
      "A lending oracle incorrectly reports a collateral price crash, triggering liquidations.",
      "What type of risk does the wrong price illustrate?",
      "Oracle/data-input risk."
    ],
    [
      "Digital identity can use signed credentials issued by trusted organisations. A verifier checks a credential's issuer, integrity, validity and holder binding where required. Avoid publishing personal data to immutable public ledgers.",
      "A college signs a qualification credential; a verifier checks the college's signature.",
      "Does the signature alone prove the college is accredited?",
      "No. The verifier must also trust and validate the issuer."
    ],
    [
      "Supply-chain systems can record custody events, batch IDs and evidence from multiple organisations. Incorrect inputs or swapped physical labels remain possible. Governance and inspections are essential.",
      "A QR label links a shipment to a ledger entry, but someone attaches it to a different shipment.",
      "What is the weakness?",
      "The physical-to-digital link can be false despite a valid record."
    ],
    [
      "Public ledgers expose transaction data and may allow identity inference. Pseudonymous addresses do not guarantee anonymity. Keep personal data off-chain where possible and evaluate retention, access and legal obligations.",
      "A hash of a short predictable customer identifier can be guessed by testing possible values.",
      "Does hashing personal data automatically make it anonymous?",
      "No. Guessability and linkability may remain."
    ]
  ],
  [
    [
      "Layer 1 is a base blockchain with its own validation and consensus. Capacity depends on design choices, hardware, network and security trade-offs. Increasing throughput can increase operational demands.",
      "A base chain processes a limited number of transactions per block; demand exceeds capacity.",
      "What trade-off can increasing block capacity introduce?",
      "Higher bandwidth, storage or processing requirements for nodes."
    ],
    [
      "Layer 2 systems process activity beyond the base layer and rely on it for specified security or settlement properties. Designs differ; sidechains do not necessarily inherit the same security.",
      "A rollup batches transactions and posts commitments or proofs to a base chain.",
      "Is every separate chain attached by a bridge a layer 2 with inherited security?",
      "No. Security assumptions vary."
    ],
    [
      "Rollups execute transactions outside the base layer and publish data/commitments under their design. Optimistic rollups use dispute mechanisms; validity rollups use cryptographic validity proofs. Data availability and upgrade powers also matter.",
      "An optimistic rollup has a challenge period; a validity rollup submits a proof of valid execution.",
      "What distinguishes validity proofs from optimistic dispute mechanisms?",
      "Validity proofs demonstrate correct execution; optimistic designs allow challenges to disputed claims."
    ],
    [
      "Bridges move value or messages between networks by verifying events, locking and releasing assets, or other mechanisms. Security depends on verification and custody design. A bridged asset may represent a claim rather than the native asset.",
      "A bridge locks token X on chain A and issues a representation on chain B.",
      "What happens if the locked backing is stolen?",
      "The representation may lose backing and value."
    ],
    [
      "A zero-knowledge proof can demonstrate a statement without revealing underlying witness information. Validity proofs may use related techniques without making all transaction data private. Proof verification does not establish unrelated real-world facts.",
      "A proof shows a calculation satisfies agreed rules without revealing its private inputs.",
      "Do all systems using validity proofs guarantee transaction privacy?",
      "No. Privacy depends on what data is exposed."
    ],
    [
      "Interoperability involves exchanging assets, messages or proofs between systems with different trust assumptions. Shared standards help but do not eliminate security and finality differences.",
      "One chain accepts a message about an event on another before the source event is final; a reorganisation removes it.",
      "Why does cross-chain finality matter?",
      "A destination may act on source events that later disappear."
    ]
  ],
  [
    [
      "Start with the business problem, not technology. A blockchain may help when independent parties need a shared auditable state and cannot rely on one operator. Compare against a conventional database with signatures and logs.",
      "One gallery manages its own inventory. A shared ledger adds cost without obvious multi-party agreement needs.",
      "When might a conventional database be preferable?",
      "When one trusted operator suffices and simpler controls meet requirements."
    ],
    [
      "A practical artwork certificate can record a unique ID, issuer, date, file commitment and evidence references. A QR code can point to a verification service. Keep sensitive data off public ledgers; address physical authentication separately.",
      "A gallery verifies a certificate ID and recalculates a supplied image hash. It also checks the issuer and physical artwork.",
      "What does a QR code alone prove?",
      "Nothing about authenticity; it is a pointer or encoded data."
    ],
    [
      "Property tokenisation must define the underlying legal interest, holding entity, investor rights, transfer restrictions, custody and enforcement. Regulations vary. A token is not a substitute for a recognised land register.",
      "A holding company owns a building; token holders receive a contractual claim to a distribution.",
      "Do token holders automatically become registered landowners?",
      "No. Legal title depends on the actual legal structure and registration."
    ],
    [
      "A product passport can link batches, producers and custody records. Use durable identifiers and trusted inspections. A copied QR code or false event can break the link between record and goods.",
      "A producer records a batch of cups, and a distributor scans it on receipt. Independent checks verify the actual batch.",
      "Why include audits and tamper-resistant identifiers?",
      "To improve confidence that the recorded events correspond to real goods."
    ],
    [
      "Verifiable credentials use digital signatures to establish integrity and issuer identity. Revocation or status mechanisms may be needed. A blockchain may be optional; privacy and selective disclosure are important.",
      "A training provider issues a signed completion credential that can later be revoked if issued in error.",
      "What should a verifier check beyond signature validity?",
      "Issuer trust, credential status and the intended holder or subject."
    ],
    [
      "Evaluate benefits, alternatives, governance, operating cost, security, legal obligations and adoption. Use a small pilot with measurable acceptance criteria and a rollback plan. A ledger cannot solve poor data quality by itself.",
      "A pilot aims to cut reconciliation time from five hours to two while keeping error rates stable.",
      "What makes a pilot objective measurable?",
      "A baseline, target metric, defined test period and evidence of results."
    ]
  ],
  [
    [
      "A clear explanation distinguishes data, hashes, network validation and consensus. Include limitations: blockchain records are tamper-evident under assumptions, not inherently truthful or private. The appropriate design depends on the use case.",
      "Explain a shared delivery register with linked records and a rule for accepting updates.",
      "What four elements should a beginner mention?",
      "Records, hash links, independent validation and agreement rules."
    ],
    [
      "A safe transaction starts by verifying the intended recipient, chain, asset, amount, fee and permissions. Use the fictional wallet to rehearse preview and confirmation. Never share private keys.",
      "A demo sender has 100 units, sends 12 and pays 1; remaining balance 87.",
      "What should happen if the displayed destination differs from your verified destination?",
      "Cancel and investigate; do not confirm."
    ],
    [
      "Compare tokens by function, issuance, transferability, backing, governance and legal rights. A fungible token, NFT, stablecoin and CBDC have different purposes and risk assumptions.",
      "A coupon token, an artwork NFT and a reserve-backed stablecoin each represent different arrangements.",
      "Which token category automatically guarantees copyright ownership?",
      "None. Rights depend on legal terms."
    ],
    [
      "For a DeFi scenario, calculate collateral coverage or pool outcomes, then identify contract, oracle, liquidity and governance risk. Treat demo values as hypothetical, not investment recommendations.",
      "Collateral £180 and debt £100 give 180%; a fall to £135 gives 135%, below a toy 150% threshold.",
      "What is the simplified outcome?",
      "The position breaches the threshold and is eligible for liquidation under the demo rules."
    ],
    [
      "A sound project assessment explains the problem, stakeholders, alternatives, trust model, data quality, costs, security, compliance and measurable outcomes. Do not equate blockchain adoption with business value.",
      "Compare a signed database and shared ledger for a multi-gallery certificate service; document the reasons for either choice.",
      "What question should come before choosing a chain?",
      "What business problem needs solving, and why is a blockchain preferable to simpler alternatives?"
    ]
  ]
];
