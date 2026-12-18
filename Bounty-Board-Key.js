/* ============================================================================
   BOUNTY BOARD KEY — RAC Field Terminal, Prospero's Dream
   ============================================================================
   This is the single file you edit for the bounty board. RAC-Terminal.html
   reads this file and renders the board, the drill-down detail view (with
   travel estimates), and the news ticker. Change the text here, refresh the
   terminal, done.

   HOW TO EDIT:
   - Plain text goes between quotes. Keep the quotes and the commas.
   - status: "OPEN" (claimable), "ASSIGNED" (the crew's current job),
     "CLOSED" (sealed / not available).
   - travel.jumps: bus jumps from Prospero's Dream. 0 = in-system (no bus).
     null travel = sealed posting, no travel block shown.
   - travel.localKcr: null = cost unknown / paid at destination. A number =
     estimated kcr for the local leg, ONE WAY — the terminal doubles it
     for the round-trip display.
   - PLAYER-FACING RULE: this terminal shows only what public feeds would
     know. No Warden spoilers, no active-warrant hints, no rumors framed as
     news. Encyclopedia, not newspaper.
   ============================================================================ */

const BOARD_KEY = {

/* ---------- travel math (applies to every bounty) ---------- */
travelConfig: {
  busKcrPerJumpPerPerson: 1,   // MPT Bus fare, per jump, per hunter
  crewSize: 4,                 // hunters traveling — confirmed session 0 (4 players)
  // Book rates (Ship Breaker's Handbook, interplanetary table) for the local leg:
  linerSteerageKcr: 1,         // JOC-III liner, steerage, per person
  linerDistantX: 2,            // x2 to a distant planet
  linerEdgeX: 4,               // x4 to the edge of the system
  shuttleCrPerPerson: 250,     // shuttle passenger seating, per person
  busNote: "MPT Bus serves dense population hubs only. 132 cryopods",
  cutterNote: "In-system legs use the RAC-issued jump-0 cutter. The firm covers maintenance."
},

/* ---------- the board ---------- */
bounties: [
  { id: "B-0101", target: "GRIMM, IANERIA", type: "DEBTOR — SKIP-TRACE", bl: 1,
    rewardDice: "1d10", rewardUnit: "Kcr", rewardNote: "(×2 IF ALIVE)", status: "CLOSED",
    client: "Brandr Mulder (via RAC)",
    fee: "1 Kcr — STAMPED PAID (PROBATIONARY)",
    lastKnown: "Doptown, Prospero's Dream",
    terms: "COMPLETE — delivered alive and coherent. 18 Kcr paid. Client deceased at delivery. Warrant closed.",
    travel: { jumps: 0,
              local: "Station transit — the target is in Doptown, on the Dream.",
              localKcr: 0 } },

  { id: "B-0129", target: "CUESTA, MAGDA", type: "NARCOTICS (MINOR)", bl: 2,
    rewardDice: "1d5", rewardMult: 10, rewardUnit: "Kcr", status: "OPEN",
    client: "Doenides Police Department (via RAC annex)",
    fee: "1 Kcr license fee applies",
    lastKnown: "Doenides — Harlow",
    terms: "Teen dealer selling Choir, a drug cooked from recycled slick-ware gel. Apprehend ALIVE — the DPD wants the supply chain, not a corpse. Do not engage Harlow Syndicate personnel without backup. Repeat client: good work here brings more work.",
    travel: { jumps: 0,
              local: "RAC cutter to Doenides (5 days transit)",
              localKcr: 0 } },

  // B-0186 BEECH absorbed into B-0241 as a bonus (2026-10-13). Full Warden detail in sector-pencils.md (Bounty 86).
  { id: "B-0241", target: "LAB 46B (BARIDON OUTPOST)", type: "INSURANCE APPRAISAL", bl: 3,
    reward: "30 Kcr (docked 25% per unaccounted staff; +30% for complete documentation)",
    sideJob: "5 Kcr — Split Log welfare check (B-0186), same Ersa trip. Knock, confirm, report. One round-trip fare covers both jobs.",
    status: "OPEN",
    client: "Di-Nobra Investigative Services (for the Baridon Marine Institute)",
    fee: "1 Kcr license fee applies",
    lastKnown: "Ersa — Observation Laboratory 46B, coastal outpost",
    terms: "Observation Laboratory 46B, a coastal marine-research outpost, sent a distress signal and went silent. Di-Nobra seeks a Contracted Investigation Team to verify all 12 staff present or accounted for, and document cause of death and responsible parties. Evidence via the Authorised Capture Device only.",
    travel: { jumps: 1,
              busRoute: "Prospero's Dream → Ersa hub",
              local: "Charter to the 46B coast + shuttle to Split Log",
              localKcr: 2 } },

  // B-0233 bonus (2026-10-19, Max): the Quick family leaves the proof-of-death
  // bonus as the hunter's choice — 100 Kcr OR one reclamation sleeve
  // (house price 100kcr, low-grade prison surplus — the 1e book lists
  // 300kcr; Max kept 100kcr and the low-grade marking, 2026-11-09) from
  // the proprietor of the Ice Box. This is the mechanism for saving
  // Grimm's backed-up consciousness after the Change.
  { id: "B-0233", target: "QUICK, ELIAS", type: "MISSING PERSON — PROOF OF DEATH", bl: 2,
    reward: "10 Kcr + bonus (hunter's choice): 100 Kcr OR one low-grade reclamation sleeve", status: "ASSIGNED",
    client: "The Quick family (via RAC annex)",
    fee: "1 Kcr license fee applies",
    lastKnown: "Prospero's Dream — Lycaon's arcade (closed)",
    terms: "Elias Quick, media mogul, vanished three years ago after a run of bad business deals. His family needs his death confirmed to take control of the company funds: 10 Kcr for verified findings. Proof of death pays a bonus, at the hunters' choice: 100 Kcr, or one low-grade reclamation sleeve (100 Kcr) held by the proprietor of the Ice Box. Proof must satisfy the family and the RAC annex. Start at Lycaon's, a closed-down Slickworld arcade on the Dream, still paying utilities on the company ledger. Annex advisory: Slicksockets are installed at the Chop Shop (500cr). A hunter with no socket installed goes in read-only by pod: safe, and unable to act inside.",
    travel: { jumps: 0,
              local: "Station transit — the target is on the Dream.",
              localKcr: 0 } },
  /* B-0204 THE CHOP SHOP KILLER retired to the refill queue 2026-10-12 —
     solid job, weakest printed backing of the five. Restore when the board
     needs a Dream body-horror slot. */
  /* B-0025 WALDEK McCUNE promoted to the board 2026-10-19 — see the live entry. */

  /* B-0220 BORGES, AMARUQ pulled from the board 2026-10-19 (Max): too early as
     a posting. Borges is now a forecast rival — licensed hunter
     (Hunter 09 "Memorius") asking after the open postings. See the ticker. */

  // B-0025 WALDEK McCUNE promoted from the refill queue 2026-10-19 (Max).
  // Book: BL3, 50 Kcr, Last Word Insurance; sole survivor of the wrecked
  // Samnite Wedding, fled the medbay mid-testimony. Teamsters Local 32819L
  // (the Strike union — Hal Otis thread). Blog adaptation notes (Empiricist's
  // Theories, unplaytested, credit if used): Dockside 50.5-A, Cabin 102-B
  // chase timeline; the blog's "Crora" backstory is blog invention, NOT printed.
  { id: "B-0025", target: "McCUNE, WALDEK", type: "MATERIAL WITNESS — SKIP-TRACE", bl: 3,
    reward: "50 Kcr", status: "OPEN",
    client: "Last Word Insurance (via RAC annex)",
    fee: "1 Kcr license fee applies",
    lastKnown: "Prospero's Dream — Dockside, Cabin 102-B",
    terms: "Sole survivor of the wrecked Samnite Wedding. Fled the medbay mid-testimony and dropped off every manifest since. Last Word carries the hull policy and wants him found before the claim settles — alive and talking. Teamsters Local 32819L has him listed active; the union isn't cooperating. Start at Cabin 102-B, Dockside.",
    travel: { jumps: 0,
              local: "Station transit — the target is on the Dream.",
              localKcr: 0 } },

  /* B-0304 YEAR OF THE RAT staged 2026-12-17 (Max): travelling casino that worked the Dream a season,
     filed departure, never shipped out; sitting in dry dock; rats have been coming from it — the source of
     the station's rats, haunted-house framing. Rides the Part B board
     refresh push after B-0233 closes; do not post live before then.
     Printed ground: Flysafe, black box, 10mcr claim, salvage rights,
     failure liability in the fine print. Shu Di / Chaoting stay Warden-only. */
  { id: "B-0304", target: "THE YEAR OF THE RAT (CASINO SHIP)", type: "RECOVERY — BLACK BOX", bl: 3,
    reward: "Salvage rights to the vessel and contents, on delivery of the black box",
    status: "OPEN",
    client: "Flysafe Insurance (via RAC annex)",
    fee: "1 Kcr license fee applies",
    lastKnown: "Prospero's Dream — Dry Dock, long-stay berth",
    terms: "The Year of the Rat is a travelling casino: she worked the Dream for a season, red paint and gold calligraphy, slot machines audible through the hull, and filed a departure a month ago. She never shipped out. No crew has been seen since, no berth fees have been paid, and Flysafe, who carries the hull policy, wants the ship's black box recovered before the claim settles. Payment is salvage rights: the vessel and everything in her, once the box is delivered. Station advisory: dock crews report vermin coming off the ship in numbers, and Vermin Patrol has logged the berth as a source. Fine print: a recovery team that fails to deliver assumes the policy liability. Read it before you sign.",
    travel: { jumps: 0,
              local: "Station transit — the ship is in dry dock on the Dream.",
              localKcr: 0 } },

  { id: "B-0132", target: "[SEALED]", type: "[SEALED]", bl: 6,
    reward: "[SEALED]", status: "CLOSED",
    client: "[SEALED]", fee: "200kcr",
    lastKnown: "[SEALED]",
    terms: "This warrant is closed to general licensees. Build your rank. Inquiries: RAC Annex.",
    travel: null }
],

/* ---------- news ticker (public feed only — encyclopedia, not newspaper) ---------- */
ticker: "+++ RIM WIRE: CREDIT IRREGULARITIES REPORTED ON TWO RIM STATIONS — MAGISTRATES INVESTIGATING +++ TEAMSTER FREIGHTERS HELD BY SHARPE CO. — YANDEE DECLINES RANSOM +++ G3 CONGLOMERATE POSTS RECORD QUARTERLY DIVIDEND +++ O2 TAX DUE: DEBTORS REMANDED TO DOPTOWN +++ ODC LEGENDS: LIFER WALKS OUT OF GREEN HELL, GUARDS BAFFLED +++ RAC ANNEX: LICENSED HUNTER AMARUQ BORGES (09 'MEMORIUS') RENEWED HIS TICKET — ASKING AFTER THE OPEN POSTINGS +++"

}; /* end BOARD_KEY — don't edit below this line */
