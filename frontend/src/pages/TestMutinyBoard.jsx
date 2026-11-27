import React, { useState } from 'react';
import MutinyBoard from '../components/MutinyBoard';
import tabletopCaptainDeskPng from '../assets/ui/backgrounds/tabletop_captain_desk.png';

/**
 * TestMutinyBoard Page
 * Dedicated Sandbox Route for visual & functional verification of Task T065.
 * Provides interactive switches for:
 * - Candidate counts: 5, 7, 8, 10
 * - Phases: LOYALTY_CHECK, MUTINY_REVEALED (Success/Fail), MUTINY_TIE_BREAKER
 * - Perspective: Crew Voter vs Incumbent Captain
 */
const TestMutinyBoard = () => {
  const [candidateCount, setCandidateCount] = useState(7);
  const [activePhase, setActivePhase] = useState('LOYALTY_CHECK');
  const [userPerspective, setUserPerspective] = useState('voter'); // 'voter' | 'captain'
  const [revealOutcome, setRevealOutcome] = useState('success'); // 'success' | 'failed'
  const [tieChooserRole, setTieChooserRole] = useState('me'); // 'me' | 'other'

  const [hasVotedState, setHasVotedState] = useState(false);

  const allMockPlayers = [
    { id: 'p1', nickname: 'Jack Sparrow', avatar: 'jack_sparrow', gunCount: 3, connectionStatus: 'ONLINE' },
    { id: 'p2', nickname: 'Hector Barbossa', avatar: 'barbossa', gunCount: 3, connectionStatus: 'ONLINE' },
    { id: 'p3', nickname: 'Joshamee Gibbs', avatar: 'gibbs', gunCount: 2, connectionStatus: 'ONLINE' },
    { id: 'p4', nickname: 'Will Turner', avatar: 'will_turner', gunCount: 2, connectionStatus: 'ONLINE' },
    { id: 'p5', nickname: 'Elizabeth Swann', avatar: 'elizabeth_swann', gunCount: 1, connectionStatus: 'ONLINE' },
    { id: 'p6', nickname: 'Tia Dalma', avatar: 'tia_dalma', gunCount: 2, connectionStatus: 'ONLINE', speechRestricted: true },
    { id: 'p7', nickname: 'Davy Jones', avatar: 'davy_jones', gunCount: 3, connectionStatus: 'OFFLINE' },
    { id: 'p8', nickname: 'Angelica Teach', avatar: 'angelica', gunCount: 2, connectionStatus: 'ONLINE' },
    { id: 'p9', nickname: 'Pintel', avatar: 'pintel', gunCount: 1, connectionStatus: 'ONLINE' },
    { id: 'p10', nickname: 'Ragetti', avatar: 'ragetti', gunCount: 1, connectionStatus: 'ONLINE' },
    { id: 'p11', nickname: 'Jack Monkey', avatar: 'jack_monkey', gunCount: 1, connectionStatus: 'ONLINE' }
  ];

  // Candidates = players excluding captain (p1)
  const currentCandidates = allMockPlayers.slice(1, candidateCount + 1);
  const currentPlayers = [allMockPlayers[0], ...currentCandidates];

  const currentUserId = userPerspective === 'captain' ? 'p1' : 'p2';

  // Construct phase-specific mutiny session
  const buildMockSession = () => {
    if (activePhase === 'LOYALTY_CHECK') {
      return {
        requiredGuns: 3,
        votes: currentCandidates.map((c) => ({
          playerId: c.id,
          hasVoted: c.id === 'p2' ? hasVotedState : c.id === 'p3' || c.id === 'p5', // Barbossa controlled by toggle
          guns: null
        }))
      };
    }

    if (activePhase === 'MUTINY_REVEALED') {
      const isSuccess = revealOutcome === 'success';
      return {
        requiredGuns: 3,
        isSuccess,
        totalGuns: isSuccess ? 5 : 2,
        winnerId: isSuccess ? 'p2' : null, // Barbossa wins if success
        winnerNickname: 'Hector Barbossa',
        winningGuns: 3,
        votes: currentCandidates.map((c, idx) => ({
          playerId: c.id,
          hasVoted: true,
          guns: idx === 0 ? 3 : (idx === 1 ? 2 : 0) // Barbossa has 3, Will has 2, others 0
        }))
      };
    }

    if (activePhase === 'MUTINY_TIE_BREAKER') {
      return {
        requiredGuns: 3,
        isSuccess: true,
        currentChooser: tieChooserRole === 'me' ? currentUserId : 'p3',
        tieCandidates: ['p2', 'p4', 'p6'], // Barbossa, Will Turner, Tia Dalma
        eliminatedCandidates: ['p6'], // Tia Dalma eliminated
        votes: currentCandidates.map((c, idx) => ({
          playerId: c.id,
          hasVoted: true,
          guns: idx < 3 ? 3 : 0
        }))
      };
    }

    return {};
  };

  const mockRoom = {
    id: 'MUTINY-TEST-ROOM',
    captainId: 'p1',
    lieutenantId: 'p3',
    navigatorId: 'p4',
    players: currentPlayers,
    status: 'IN_GAME',
    gamePhase: activePhase,
    phaseDeadline: activePhase === 'LOYALTY_CHECK' ? Date.now() + 45000 : null,
    mutinySession: buildMockSession()
  };

  return (
    <div className="min-h-screen w-full bg-[#080504] flex flex-col items-center p-2 select-none overflow-y-auto font-body">
      {/* ── Sandbox Controls Bar ── */}
      <div className="sticky top-0 mb-3 z-50 bg-black/90 px-4 py-2 rounded-xl border border-gold/40 text-xs text-parchment shadow-2xl flex flex-wrap items-center justify-center gap-2 max-w-[1500px]">
        {/* Candidate Count */}
        <div className="flex items-center gap-1.5 border-r border-stone-700 pr-3">
          <span className="font-heading font-black text-gold">Crew:</span>
          {[4, 5, 6, 7, 8, 9, 10].map(cnt => (
            <button
              key={cnt}
              type="button"
              id={`btn-crew-${cnt}`}
              onClick={() => setCandidateCount(cnt)}
              className={`px-2 py-0.5 rounded font-heading font-black cursor-pointer ${
                candidateCount === cnt ? 'bg-gold text-black' : 'bg-stone-800 text-parchment hover:bg-stone-700'
              }`}
            >
              {cnt}
            </button>
          ))}
        </div>

        {/* Phase Selector */}
        <div className="flex items-center gap-1.5 border-r border-stone-700 pr-3">
          <span className="font-heading font-black text-gold">Phase:</span>
          <button
            type="button"
            id="btn-phase-loyalty"
            onClick={() => setActivePhase('LOYALTY_CHECK')}
            className={`px-2 py-0.5 rounded font-heading font-black cursor-pointer ${
              activePhase === 'LOYALTY_CHECK' ? 'bg-amber-600 text-white' : 'bg-stone-800 text-parchment hover:bg-stone-700'
            }`}
          >
            LOYALTY CHECK
          </button>
          <button
            type="button"
            id="btn-phase-reveal-success"
            onClick={() => {
              setActivePhase('MUTINY_REVEALED');
              setRevealOutcome('success');
            }}
            className={`px-2 py-0.5 rounded font-heading font-black cursor-pointer ${
              activePhase === 'MUTINY_REVEALED' && revealOutcome === 'success' ? 'bg-red-600 text-white' : 'bg-stone-800 text-parchment hover:bg-stone-700'
            }`}
          >
            REVEAL (Success)
          </button>
          <button
            type="button"
            id="btn-phase-reveal-failed"
            onClick={() => {
              setActivePhase('MUTINY_REVEALED');
              setRevealOutcome('failed');
            }}
            className={`px-2 py-0.5 rounded font-heading font-black cursor-pointer ${
              activePhase === 'MUTINY_REVEALED' && revealOutcome === 'failed' ? 'bg-emerald-600 text-white' : 'bg-stone-800 text-parchment hover:bg-stone-700'
            }`}
          >
            REVEAL (Failed)
          </button>
          <button
            type="button"
            id="btn-phase-tie"
            onClick={() => setActivePhase('MUTINY_TIE_BREAKER')}
            className={`px-2 py-0.5 rounded font-heading font-black cursor-pointer ${
              activePhase === 'MUTINY_TIE_BREAKER' ? 'bg-purple-600 text-white' : 'bg-stone-800 text-parchment hover:bg-stone-700'
            }`}
          >
            TIE BREAKER
          </button>
        </div>

        {/* Perspective */}
        <div className="flex items-center gap-1.5 border-r border-stone-700 pr-3">
          <span className="font-heading font-black text-gold">View as:</span>
          <button
            type="button"
            id="btn-view-voter"
            onClick={() => setUserPerspective('voter')}
            className={`px-2 py-0.5 rounded font-heading font-black cursor-pointer ${
              userPerspective === 'voter' ? 'bg-blue-600 text-white' : 'bg-stone-800 text-parchment hover:bg-stone-700'
            }`}
          >
            Voter (Barbossa)
          </button>
          <button
            type="button"
            id="btn-view-captain"
            onClick={() => setUserPerspective('captain')}
            className={`px-2 py-0.5 rounded font-heading font-black cursor-pointer ${
              userPerspective === 'captain' ? 'bg-yellow-600 text-white' : 'bg-stone-800 text-parchment hover:bg-stone-700'
            }`}
          >
            Captain (Jack)
          </button>
        </div>

        {/* Voter Toggle (Only in LOYALTY_CHECK & Voter perspective) */}
        {activePhase === 'LOYALTY_CHECK' && userPerspective === 'voter' && (
          <div className="flex items-center gap-1.5 border-r border-stone-700 pr-3">
            <span className="font-heading font-black text-amber-400">Vote State:</span>
            <button
              type="button"
              id="btn-toggle-voted"
              onClick={() => setHasVotedState(!hasVotedState)}
              className={`px-2 py-0.5 rounded font-heading font-black cursor-pointer ${
                hasVotedState ? 'bg-emerald-800 text-emerald-200' : 'bg-red-800 text-red-200'
              }`}
            >
              {hasVotedState ? 'Committed (Sealed)' : 'Not Voted (Bidding)'}
            </button>
          </div>
        )}

        {/* Tie Chooser Toggle */}
        {activePhase === 'MUTINY_TIE_BREAKER' && (
          <div className="flex items-center gap-1.5">
            <span className="font-heading font-black text-purple-400">Chooser:</span>
            <button
              type="button"
              id="btn-toggle-tie-chooser"
              onClick={() => setTieChooserRole(tieChooserRole === 'me' ? 'other' : 'me')}
              className="px-2 py-0.5 rounded font-heading font-black bg-purple-900 text-purple-200 hover:bg-purple-800 cursor-pointer"
            >
              {tieChooserRole === 'me' ? 'ME (Active Chooser)' : 'OTHER (Waiting)'}
            </button>
          </div>
        )}
      </div>

      {/* ── Tabletop Canvas Container ── */}
      <div className="relative w-[96vw] max-w-[1500px] aspect-[1920/1069] flex items-center justify-center filter drop-shadow-[0_25px_60px_rgba(0,0,0,0.98)]">
        {/* Tabletop Desk Wood Background */}
        <img
          src={tabletopCaptainDeskPng}
          alt="Captain Desk"
          className="absolute inset-0 w-full h-full object-fill pointer-events-none select-none z-0"
        />

        {/* Central Stage: Exactly Matching In-Desk Brass Opening Coordinates */}
        <div
          className="absolute z-10 overflow-visible"
          style={{
            left: '11.82%',
            right: '11.82%',
            top: '18.15%',
            bottom: '16.37%'
          }}
        >
          <MutinyBoard
            room={mockRoom}
            currentUserId={currentUserId}
            myRole="PIRATE"
            onSubmitVote={(guns) => {
              console.log('TestMutinyBoard -> onSubmitVote:', guns);
              alert(`Pledged ${guns} guns!`);
            }}
            onConfirmOutcome={() => {
              console.log('TestMutinyBoard -> onConfirmOutcome');
              alert('Captain confirmed outcome!');
            }}
            onEliminateTieCandidate={(candId) => {
              console.log('TestMutinyBoard -> onEliminateTieCandidate:', candId);
              alert(`Eliminated rival ${candId}!`);
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default TestMutinyBoard;
