import React, { useState, useEffect } from 'react';
import trayMutinyVelvetPng from '../assets/ui/frames/tray_mutiny_velvet.png';
import daisMutinyCommandStakesPng from '../assets/ui/frames/dais_mutiny_command_stakes.png';
import docketMutinySailorPng from '../assets/ui/frames/docket_mutiny_sailor.png';
import frameStepperCounterPng from '../assets/ui/frames/frame_stepper_counter.png';
import plaqueStatusDeliberatingPng from '../assets/ui/sprites/plaque_status_deliberating.png';
import plaqueStatusCommittedPng from '../assets/ui/sprites/plaque_status_committed.png';
import plaqueRevealedGunsPng from '../assets/ui/sprites/plaque_revealed_guns.png';
import stigmaTieEliminatedPng from '../assets/ui/sprites/stigma_tie_eliminated.png';
import gemEmeraldOnlinePng from '../assets/ui/sprites/gem_emerald_online.png';
import gemRubyOfflinePng from '../assets/ui/sprites/gem_ruby_offline.png';
import iconSilenceTonguePng from '../assets/ui/sprites/icon_silence_cut_tongue.png';
import tokenAdmiraltyKeyPng from '../assets/ui/sprites/token_admiralty_key.png';
import tokenBrassHelmPng from '../assets/ui/sprites/token_brass_helm.png';
import btnStepperMinusPng from '../assets/ui/buttons/btn_stepper_minus.png';
import btnStepperPlusPng from '../assets/ui/buttons/btn_stepper_plus.png';
import btnLockBidPng from '../assets/ui/buttons/btn_lock_bid.png';
import btnEliminateCandidatePng from '../assets/ui/buttons/btn_eliminate_candidate.png';
import btnRatifyCommandPng from '../assets/ui/buttons/btn_ratify_command.png';
import { getAvatarSrc } from '../constants/avatars';
import { SoundEngine } from '../utils/soundEffects';
import CrewAppointment from './CrewAppointment';

/**
 * MutinyBoard Component (Task T065)
 * "Eldritch Parchment" Tactile Command Tray & Sailor Dockets.
 * 1:1 In-Frame Fit inside Captain's Tabletop Central Stage (1466 × 700 px ~ 2.094:1).
 * Supports:
 * - LOYALTY_CHECK (Bidding phase with modular [-] [Count] [+] stepper & lock-in wager)
 * - MUTINY_REVEALED (Dramatic reveal with dual flintlocks, ivory dials, and Captain ratification)
 * - MUTINY_TIE_BREAKER (Standoff chain elimination with lockplate ELIMINATE triggers)
 * - DAY_1_CREW_SELECTION / APPOINT_TEAM (Seamless delegation to CrewAppointment)
 */
const MutinyBoard = ({
  room = {},
  currentUserId,
  myRole,
  onAppointTeam,
  onSubmitVote,
  onConfirmOutcome,
  onEliminateTieCandidate,
  onCutTongue
}) => {
  const [gunVote, setGunVote] = useState(0);
  const [hasVotedLocal, setHasVotedLocal] = useState(false);
  const [timeLeft, setTimeLeft] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const players = room.players || [];
  const myId = room.myId || currentUserId;
  const me = players.find(p => p.id === myId || p.sessionToken === currentUserId) || {};
  const isCaptain = room.captainId === me.id;
  const session = room.mutinySession || {};
  const gamePhase = room.gamePhase;

  // Delegate directly to CrewAppointment if room is in appointment phase
  if (gamePhase === 'DAY_1_CREW_SELECTION' || gamePhase === 'APPOINT_TEAM') {
    return (
      <CrewAppointment
        room={room}
        currentUserId={currentUserId}
        myRole={myRole}
        onAppointTeam={onAppointTeam}
      />
    );
  }

  // Countdown timer calculation
  useEffect(() => {
    if (!room.phaseDeadline) {
      setTimeLeft(null);
      return;
    }

    const interval = setInterval(() => {
      const remaining = Math.max(0, Math.ceil((room.phaseDeadline - Date.now()) / 1000));
      setTimeLeft(remaining);
      if (remaining <= 0) clearInterval(interval);
    }, 500);

    return () => clearInterval(interval);
  }, [room.phaseDeadline]);

  // Play gunshot sound when MUTINY_REVEALED
  useEffect(() => {
    if (gamePhase === 'MUTINY_REVEALED') {
      SoundEngine.playGunshot();
    }
  }, [gamePhase]);

  // Reset local vote state when phase changes or sync with session
  useEffect(() => {
    if (gamePhase === 'LOYALTY_CHECK') {
      const myVote = session.votes?.find(v => v.playerId === me.id);
      if (myVote && myVote.hasVoted) {
        setHasVotedLocal(true);
      } else {
        setHasVotedLocal(false);
      }
    }
  }, [gamePhase, session.votes, me.id]);

  // Reset gunVote and submitting state only upon phase transition to LOYALTY_CHECK
  useEffect(() => {
    if (gamePhase === 'LOYALTY_CHECK') {
      setGunVote(0);
      setIsSubmitting(false);
    }
  }, [gamePhase]);

  const handleVoteSubmit = () => {
    if (isSubmitting || hasVotedLocal) return;
    setIsSubmitting(true);
    SoundEngine.playBell();
    if (typeof onSubmitVote === 'function') {
      onSubmitVote(gunVote);
    }
    setHasVotedLocal(true);
  };

  const captainPlayer = players.find(p => p.id === room.captainId) || {};
  const ltPlayer = players.find(p => p.id === (room.lieutenantId || room.nominatedLieutenantId || session.nominatedLieutenantId));
  const navPlayer = players.find(p => p.id === (room.navigatorId || room.nominatedNavigatorId || session.nominatedNavigatorId));

  const totalRequiredGuns = session.requiredGuns || 3;
  const votesList = session.votes || [];
  const currentChooser = players.find(p => p.id === session.currentChooser);
  const tieCandidates = session.tieCandidates || [];
  const eliminatedCandidates = session.eliminatedCandidates || [];

  // Candidates list (all living non-captain crew members)
  const crewCandidates = players.filter(p => p.id !== room.captainId && p.status !== 'ELIMINATED');

  // Candidates partitioning:
  // Normal room (<= 6 candidates, i.e. <= 7 players in room):
  //   - All candidates in center below Dais (<= 4: 1 row; 5-6: 2 rows of 3).
  //   - No cards placed in the top corners flanking the Dais.
  // Crowded room (> 6 candidates, i.e. 8 to 11 players in room):
  //   - Top-Left & Top-Right corner cards placed flanking the Dais at top.
  //   - If 10 candidates: Mid-Left and Mid-Right flank cards placed on the flanks below top cards.
  //   - If 9 candidates: Mid-Left flank card placed.
  //   - Center area holds up to 6 candidates split into 2 rows of 3.
  const isCrowded = crewCandidates.length > 6;

  let leftTopCandidate = null;
  let rightTopCandidate = null;
  let leftMidCandidate = null;
  let rightMidCandidate = null;
  let centerRow1Candidates = [];
  let centerRow2Candidates = [];

  if (!isCrowded) {
    if (crewCandidates.length <= 4) {
      centerRow1Candidates = crewCandidates;
    } else if (crewCandidates.length === 5) {
      centerRow1Candidates = crewCandidates.slice(0, 3);
      centerRow2Candidates = crewCandidates.slice(3);
    } else {
      // 6 candidates
      centerRow1Candidates = crewCandidates.slice(0, 3);
      centerRow2Candidates = crewCandidates.slice(3, 6);
    }
  } else {
    // Crowded room (7 to 10 candidates)
    leftTopCandidate = crewCandidates[0] || null;
    rightTopCandidate = crewCandidates[1] || null;
    let currIdx = 2;
    if (crewCandidates.length === 10) {
      leftMidCandidate = crewCandidates[currIdx++];
      rightMidCandidate = crewCandidates[currIdx++];
    } else if (crewCandidates.length === 9) {
      leftMidCandidate = crewCandidates[currIdx++];
    }
    const centerPool = crewCandidates.slice(currIdx);
    if (centerPool.length <= 3) {
      centerRow1Candidates = centerPool;
    } else {
      centerRow1Candidates = centerPool.slice(0, 3);
      centerRow2Candidates = centerPool.slice(3, 6);
    }
  }

  // Reusable Sailor Docket Card Renderer
  const renderSailorDocket = (candidate) => {
    const isCandidateMe = candidate.id === me.id;
    const isEliminated = candidate.status === 'ELIMINATED';
    const isOnline = candidate.connectionStatus !== 'OFFLINE';
    const isSilenced = Boolean(candidate.speechRestricted);

    // Vote state in LOYALTY_CHECK
    const voterRecord = votesList.find(v => v.playerId === candidate.id);
    const hasCommitted = Boolean(voterRecord?.hasVoted);

    // Reveal state in MUTINY_REVEALED
    const revealedGuns = voterRecord?.guns ?? 0;
    const isWinner = session.winnerId === candidate.id;

    // Tie-breaker state in MUTINY_TIE_BREAKER
    const isTieRival = tieCandidates.includes(candidate.id);
    const isTieEliminated = eliminatedCandidates.includes(candidate.id);
    const isMyTurnToEliminate = gamePhase === 'MUTINY_TIE_BREAKER' && session.currentChooser === me.id && isTieRival && candidate.id !== me.id;

    // Soft radial luminous aura for the avatar porthole (matching Dais porthole style)
    let avatarAura = undefined;
    if (isWinner) {
      avatarAura = '0 0 16px 3.5px rgba(234, 179, 8, 0.85)'; // Gold radiant crown for new captain
    } else if (isTieRival && !isTieEliminated) {
      avatarAura = '0 0 15px 3px rgba(168, 85, 247, 0.80)'; // Purple standoff aura
    } else if (isCandidateMe) {
      avatarAura = '0 0 14px 3px rgba(245, 158, 11, 0.75)'; // Warm radiant amber halo for "Me"
    }

    return (
      <div
        key={candidate.id}
        className="relative h-full aspect-[811/1105] flex-shrink-0 transition-transform duration-200 hover:scale-[1.02]"
      >
        {/* Cartographer Plaque Wooden Frame */}
        <img
          src={docketMutinySailorPng}
          alt="Sailor Docket"
          className="absolute inset-0 w-full h-full object-fill pointer-events-none select-none z-0"
          aria-hidden="true"
        />

        {/* 1. Top Circular Porthole (cx=50%, cy=22.48%, r=131px -> width=32.3%) */}
        <div
          className="absolute -translate-x-1/2 -translate-y-1/2 z-10 flex items-center justify-center pointer-events-none"
          style={{
            left: '50%',
            top: '22.48%',
            width: '32.3%',
            aspectRatio: '1 / 1'
          }}
        >
          <div
            className="relative w-full h-full rounded-full overflow-hidden bg-black/70 border border-gold/40 shadow-inner"
            style={{
              boxShadow: avatarAura
            }}
          >
            <img
              src={getAvatarSrc(candidate.avatar)}
              alt={candidate.nickname || candidate.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Online / Offline Gem Indicator */}
          <div className="absolute top-0 right-0 w-[26%] aspect-square z-20">
            <img
              src={isOnline ? gemEmeraldOnlinePng : gemRubyOfflinePng}
              alt={isOnline ? 'Online' : 'Offline'}
              className="w-full h-full object-contain filter drop-shadow"
            />
          </div>

          {/* Silenced (Cut Tongue) Indicator */}
          {isSilenced && (
            <div className="absolute bottom-0 left-0 w-[28%] aspect-square z-20" title="Silenced (Cut Tongue)">
              <img
                src={iconSilenceTonguePng}
                alt="Silenced"
                className="w-full h-full object-contain filter drop-shadow"
              />
            </div>
          )}
        </div>

        {/* 2. Middle Carved Nameplate (cx: 50%, cy: 50.4%, h: 8.8%) */}
        <div
          className="absolute z-10 flex items-center justify-center overflow-hidden px-1 pointer-events-none"
          style={{
            top: '46.0%',
            left: '14%',
            right: '14%',
            height: '8.8%'
          }}
        >
          <span
            className={`font-heading font-black text-[clamp(6.5px,0.75vw,10.5px)] truncate tracking-wide text-shadow-sm leading-none text-center ${
              isCandidateMe ? 'text-amber-300' : 'text-parchment-bright'
            }`}
            title={candidate.nickname || candidate.name}
          >
            {candidate.nickname || candidate.name}
          </span>
        </div>

        {/* 3. Lower Cassette Slot (cx: 50%, cy: 75.57%, w: 78%, h: 28.5%) - Fit Horizontally with Vertical Overlap */}
        <div
          className="absolute z-20 flex items-center justify-center pointer-events-none"
          style={{
            top: '75.57%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '78%',
            height: '28.5%'
          }}
        >
          {/* Phase: LOYALTY_CHECK */}
          {gamePhase === 'LOYALTY_CHECK' && (
            <img
              src={hasCommitted ? plaqueStatusCommittedPng : plaqueStatusDeliberatingPng}
              alt={hasCommitted ? 'Vote Committed' : 'Deliberating'}
              className="w-full h-full object-contain filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]"
            />
          )}

          {/* Phase: MUTINY_REVEALED */}
          {gamePhase === 'MUTINY_REVEALED' && (
            <div className="relative w-full h-full flex items-center justify-center">
              <img
                src={plaqueRevealedGunsPng}
                alt="Revealed Guns"
                className="w-full h-full object-contain filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]"
              />
              {/* Overlaid Revealed Guns Count on Laurel-wreathed Medal Plate (cx: 50%, cy: 50%) */}
              <span
                className="absolute font-heading font-black text-[clamp(11px,1.25vw,17px)] text-red-700 leading-none select-none"
                style={{
                  left: '50%',
                  top: '50%',
                  transform: 'translate(-50%, -50%)'
                }}
              >
                {revealedGuns}
              </span>

              {/* Winner New Captain Crown Stigma Overlay */}
              {isWinner && (
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 bg-amber-500/90 text-black px-1.5 py-0.5 rounded border border-yellow-200 font-heading font-black text-[6px] tracking-widest whitespace-nowrap z-30 shadow-md">
                  NEW CAPTAIN
                </div>
              )}
            </div>
          )}

          {/* Phase: MUTINY_TIE_BREAKER */}
          {gamePhase === 'MUTINY_TIE_BREAKER' && (
            <div className="relative w-full h-full flex items-center justify-center">
              {isMyTurnToEliminate ? (
                /* Interactive Eliminate Button */
                <button
                  type="button"
                  onClick={() => {
                    SoundEngine.playGunshot();
                    if (typeof onEliminateTieCandidate === 'function') {
                      onEliminateTieCandidate(candidate.id);
                    }
                  }}
                  className="w-full h-full p-0 bg-transparent border-0 cursor-pointer hover:scale-105 active:scale-95 transition-transform flex items-center justify-center pointer-events-auto"
                  title={`Eliminate ${candidate.nickname || candidate.name}`}
                >
                  <img
                    src={btnEliminateCandidatePng}
                    alt="Eliminate"
                    className="w-full h-full object-contain filter drop-shadow-[0_3px_6px_rgba(0,0,0,0.9)] animate-pulse"
                  />
                </button>
              ) : isTieEliminated ? (
                /* Eliminated Chains Overlay */
                <img
                  src={stigmaTieEliminatedPng}
                  alt="Eliminated"
                  className="w-full h-full object-contain filter drop-shadow-[0_3px_6px_rgba(0,0,0,0.9)]"
                />
              ) : (
                /* Normal Committed Plaque or Revealed Plaque */
                <div className="relative w-full h-full flex items-center justify-center">
                  <img
                    src={plaqueRevealedGunsPng}
                    alt="Tied Guns"
                    className="w-full h-full object-contain filter drop-shadow"
                  />
                  <span
                    className="absolute font-heading font-black text-[clamp(10px,1.15vw,15px)] text-purple-700 leading-none select-none"
                    style={{
                      left: '50%',
                      top: '50%',
                      transform: 'translate(-50%, -50%)'
                    }}
                  >
                    {revealedGuns}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* 4. General Eliminated Overlay */}
        {isEliminated && (
          <div className="absolute inset-0 z-30 pointer-events-none flex items-center justify-center">
            <img
              src={stigmaTieEliminatedPng}
              alt="Eliminated"
              className="w-full h-full object-contain filter drop-shadow-[0_6px_12px_rgba(0,0,0,0.95)]"
            />
          </div>
        )}
      </div>
    );
  };

  return (
    <div
      className={`relative w-full h-full select-none overflow-visible bg-transparent ${
        gamePhase === 'MUTINY_REVEALED' ? 'animate-gun-shake' : ''
      }`}
    >
      {/* ── Background Canvas: Red Velvet Mutiny Tray (Fits 1:1 into In-Desk Brass Opening) ── */}
      <img
        src={trayMutinyVelvetPng}
        alt="Mutiny Velvet Tray"
        className="absolute inset-0 w-full h-full object-fill pointer-events-none select-none z-0"
        aria-hidden="true"
      />

      {/* ── Section A: Top Command Stakes Dais (Scaled down by 30%, horizontal beam touching border, hat protruding outside) ── */}
      <div
        className="absolute left-1/2 -translate-x-1/2 z-10 filter drop-shadow-[0_4px_10px_rgba(0,0,0,0.85)]"
        style={{
          top: '-6.6%',
          width: '52%',
          aspectRatio: '1346 / 389'
        }}
      >
        {/* Dais Wood Texture & Brass Crest */}
        <img
          src={daisMutinyCommandStakesPng}
          alt="Command Stakes Dais"
          className="absolute inset-0 w-full h-full object-fill pointer-events-none select-none z-0"
          aria-hidden="true"
        />

        {/* Cradle 1 (Left): Lieutenant Porthole (cx: 33.14%, cy: 58.87%, w: 12.4%) */}
        <div
          className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center z-10"
          style={{
            left: '33.14%',
            top: '58.87%',
            width: '12.4%',
            aspectRatio: '1 / 1'
          }}
        >
          {ltPlayer ? (
            <div
              className="relative w-full h-full rounded-full flex items-center justify-center pointer-events-none"
              style={{
                boxShadow: '0 0 13px 2.5px rgba(99, 102, 241, 0.58)'
              }}
            >
              <img
                src={getAvatarSrc(ltPlayer.avatar)}
                alt={ltPlayer.nickname || 'Lieutenant'}
                className="w-full h-full object-cover rounded-full"
              />
            </div>
          ) : (
            <div className="w-[85%] h-[85%] flex items-center justify-center opacity-70">
              <img src={tokenBrassHelmPng} alt="Helm" className="w-full h-full object-contain" />
            </div>
          )}
        </div>

        {/* Cradle 2 (Center): Incumbent Captain Porthole (cx: 50.00%, cy: 58.87%, w: 12.4%) */}
        <div
          className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center z-10"
          style={{
            left: '50.00%',
            top: '58.87%',
            width: '12.4%',
            aspectRatio: '1 / 1'
          }}
        >
          <div
            className="relative w-full h-full rounded-full flex items-center justify-center pointer-events-none"
            style={{
              boxShadow: '0 0 15px 3px rgba(234, 179, 8, 0.62)'
            }}
          >
            <img
              src={getAvatarSrc(captainPlayer.avatar)}
              alt={captainPlayer.nickname || 'Captain'}
              className="w-full h-full object-cover rounded-full"
            />
          </div>
        </div>

        {/* Cradle 3 (Right): Navigator Porthole (cx: 66.64%, cy: 58.87%, w: 12.4%) */}
        <div
          className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center z-10"
          style={{
            left: '66.64%',
            top: '58.87%',
            width: '12.4%',
            aspectRatio: '1 / 1'
          }}
        >
          {navPlayer ? (
            <div
              className="relative w-full h-full rounded-full flex items-center justify-center pointer-events-none"
              style={{
                boxShadow: '0 0 13px 2.5px rgba(52, 211, 153, 0.58)'
              }}
            >
              <img
                src={getAvatarSrc(navPlayer.avatar)}
                alt={navPlayer.nickname || 'Navigator'}
                className="w-full h-full object-cover rounded-full"
              />
            </div>
          ) : (
            <div className="w-[85%] h-[85%] flex items-center justify-center opacity-70">
              <img src={tokenAdmiraltyKeyPng} alt="Key" className="w-full h-full object-contain" />
            </div>
          )}
        </div>

        {/* Target Vault Parchment: Dead-centered horizontally & vertically in cream paper bed */}
        <div
          className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center text-center z-10 pointer-events-none"
          style={{
            left: '87.0%',
            top: '68.4%',
            width: '13.0%'
          }}
        >
          <div className="flex items-center justify-center gap-1 whitespace-nowrap leading-none">
            <span className="font-heading font-black text-[clamp(6px,0.65vw,9px)] text-[#4A3218] uppercase tracking-wider">
              GOAL:
            </span>
            {gamePhase === 'MUTINY_REVEALED' ? (
              <span className="font-heading font-black text-[clamp(7.5px,0.85vw,11.5px)] text-red-700">
                {session.totalGuns || 0} / {totalRequiredGuns}
              </span>
            ) : (
              <span className="font-heading font-black text-[clamp(8px,0.9vw,12px)] text-red-700">
                {totalRequiredGuns}
              </span>
            )}
            <span className="font-heading font-black text-[clamp(6px,0.65vw,9px)] text-[#4A3218] uppercase tracking-wider">
              GUNS
            </span>
          </div>
          {timeLeft !== null && (
            <span className="font-heading font-black text-[clamp(5px,0.5vw,7px)] text-amber-950 bg-amber-400/40 px-1 py-0.2 rounded leading-none mt-0.5 inline-block">
              ⏱ {timeLeft}s
            </span>
          )}
        </div>
      </div>

      {/* ── Flank Card (Top-Left): Flanking Dais on Left Corner (Shifted down inside velvet detail) ── */}
      {leftTopCandidate && (
        <div
          className="absolute z-10 flex items-center justify-center filter drop-shadow-[0_4px_10px_rgba(0,0,0,0.85)]"
          style={{
            top: '8.5%',
            left: '13.5%',
            transform: 'translateX(-50%)',
            height: '29.3%',
            aspectRatio: '811 / 1105'
          }}
        >
          {renderSailorDocket(leftTopCandidate)}
        </div>
      )}

      {/* ── Flank Card (Top-Right): Flanking Dais on Right Corner (Shifted down inside velvet detail) ── */}
      {rightTopCandidate && (
        <div
          className="absolute z-10 flex items-center justify-center filter drop-shadow-[0_4px_10px_rgba(0,0,0,0.85)]"
          style={{
            top: '8.5%',
            left: '86.5%',
            transform: 'translateX(-50%)',
            height: '29.3%',
            aspectRatio: '811 / 1105'
          }}
        >
          {renderSailorDocket(rightTopCandidate)}
        </div>
      )}

      {/* ── Flank Card (Mid-Left): Directly below Top-Left Card on Left Flank ── */}
      {leftMidCandidate && (
        <div
          className="absolute z-10 flex items-center justify-center filter drop-shadow-[0_4px_10px_rgba(0,0,0,0.85)]"
          style={{
            top: '45.0%',
            left: '13.5%',
            transform: 'translateX(-50%)',
            height: '29.3%',
            aspectRatio: '811 / 1105'
          }}
        >
          {renderSailorDocket(leftMidCandidate)}
        </div>
      )}

      {/* ── Flank Card (Mid-Right): Directly below Top-Right Card on Right Flank ── */}
      {rightMidCandidate && (
        <div
          className="absolute z-10 flex items-center justify-center filter drop-shadow-[0_4px_10px_rgba(0,0,0,0.85)]"
          style={{
            top: '45.0%',
            left: '86.5%',
            transform: 'translateX(-50%)',
            height: '29.3%',
            aspectRatio: '811 / 1105'
          }}
        >
          {renderSailorDocket(rightMidCandidate)}
        </div>
      )}

      {/* ── Section B: Central Sailor Cards Area (Under Dais, 1 or 2 rows) ── */}
      {centerRow2Candidates.length === 0 ? (
        <div
          className="absolute z-10 flex items-center justify-center gap-4 sm:gap-6 px-4 overflow-visible"
          style={{
            top: '45.0%',
            left: '20%',
            right: '20%',
            height: '29.3%'
          }}
        >
          {centerRow1Candidates.map(renderSailorDocket)}
        </div>
      ) : (
        <>
          {/* Row 1: up to 3 cards centered beneath Dais */}
          <div
            className="absolute z-10 flex items-center justify-center gap-4 sm:gap-6 px-4 overflow-visible"
            style={{
              top: '26.5%',
              left: '20%',
              right: '20%',
              height: '29.3%'
            }}
          >
            {centerRow1Candidates.map(renderSailorDocket)}
          </div>

          {/* Row 2: up to 3 cards centered beneath Row 1 */}
          <div
            className="absolute z-10 flex items-center justify-center gap-4 sm:gap-6 px-4 overflow-visible"
            style={{
              top: '58.5%',
              left: '20%',
              right: '20%',
              height: '29.3%'
            }}
          >
            {centerRow2Candidates.map(renderSailorDocket)}
          </div>
        </>
      )}

      {/* ── Section C: Tabletop Controls Dock (Moved outside velvet tray onto Captain Desk Wood Planks) ── */}
      <div
        className="absolute z-20 flex items-center justify-center pointer-events-auto"
        style={{
          top: '102.5%',
          height: '14.0%',
          left: '4%',
          right: '4%'
        }}
      >
        {/* SUB-PHASE 1: LOYALTY_CHECK */}
        {gamePhase === 'LOYALTY_CHECK' && (
          isCaptain ? (
            /* Captain's Observe Placard */
            <div className="flex flex-col items-center justify-center text-center p-2 filter drop-shadow">
              <span className="font-heading font-black text-amber-200 text-sm sm:text-base tracking-widest uppercase">
                THE CAPTAIN STANDS TRIAL
              </span>
              <span className="font-heading text-parchment-dim text-xs sm:text-sm tracking-wide">
                Observe the loyalty of your crew as they decide whether to raise arms against your command.
              </span>
            </div>
          ) : !hasVotedLocal ? (
            /* Non-Captain Active Bidding Dock */
            <div className="flex items-center justify-center gap-3 sm:gap-6 w-full h-full px-4">
              {/* Stepper Kit [-] [Counter] [+] */}
              <div className="flex items-center justify-center gap-1.5 sm:gap-2 h-[75%] sm:h-[82%] pointer-events-auto">
                {/* Minus Button - Always fully visible (opacity-100) per user request */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    SoundEngine.playClick?.();
                    setGunVote(v => Math.max(0, v - 1));
                  }}
                  className="h-full aspect-square p-0 bg-transparent border-0 cursor-pointer hover:scale-105 active:scale-95 transition-transform opacity-100"
                  title="Decrease Gun Wager"
                >
                  <img
                    src={btnStepperMinusPng}
                    alt="Minus"
                    className="w-full h-full object-contain filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]"
                  />
                </button>

                {/* Counter Frame */}
                <div className="relative h-full aspect-[480/280] flex items-center justify-center filter drop-shadow-[0_3px_6px_rgba(0,0,0,0.9)]">
                  <img
                    src={frameStepperCounterPng}
                    alt="Counter Frame"
                    className="absolute inset-0 w-full h-full object-fill pointer-events-none select-none z-0"
                  />
                  <div className="relative z-10 flex flex-col items-center justify-center text-center leading-none">
                    <span className="font-heading font-black text-[clamp(5.5px,0.65vw,9px)] text-[#4A3218] uppercase tracking-widest">
                      SECRET PLEDGE
                    </span>
                    <span className="font-heading font-black text-[clamp(9px,1.1vw,16px)] text-red-600 leading-none mt-0.5">
                      {gunVote} {gunVote === 1 ? 'GUN' : 'GUNS'}
                    </span>
                  </div>
                </div>

                {/* Plus Button */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    const maxGuns = typeof me.gunCount === 'number' ? me.gunCount : 3;
                    SoundEngine.playClick?.();
                    setGunVote(v => Math.min(maxGuns, v + 1));
                  }}
                  className="h-full aspect-square p-0 bg-transparent border-0 cursor-pointer hover:scale-105 active:scale-95 transition-transform opacity-100"
                  title="Increase Gun Wager"
                >
                  <img
                    src={btnStepperPlusPng}
                    alt="Plus"
                    className="w-full h-full object-contain filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]"
                  />
                </button>
              </div>

              {/* Lock In Wager Button */}
              <button
                type="button"
                onClick={handleVoteSubmit}
                disabled={isSubmitting}
                className="h-[80%] sm:h-[88%] aspect-[1270/242] p-0 bg-transparent border-0 cursor-pointer hover:scale-105 active:scale-95 transition-transform pointer-events-auto"
                title="Lock in Secret Gun Pledge"
              >
                <img
                  src={btnLockBidPng}
                  alt="Lock In Wager"
                  className="w-full h-full object-contain filter drop-shadow-[0_4px_10px_rgba(0,0,0,0.9)]"
                />
              </button>
            </div>
          ) : (
            /* Non-Captain Already Voted Sealed Placard */
            <div className="flex flex-col items-center justify-center text-center p-2 filter drop-shadow">
              <span className="font-heading font-black text-emerald-400 text-sm sm:text-base tracking-widest uppercase">
                ✓ PLEDGE SEALED IN BLOOD — {gunVote} {gunVote === 1 ? 'GUN' : 'GUNS'} COMMITTED
              </span>
              <span className="font-heading text-parchment-dim text-xs sm:text-sm tracking-wide">
                Waiting for fellow crew members to cast their secret ballots...
              </span>
            </div>
          )
        )}

        {/* SUB-PHASE 2: MUTINY_REVEALED */}
        {gamePhase === 'MUTINY_REVEALED' && (
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full h-full px-4">
            {/* Outcome Announcement */}
            <div className="flex flex-col items-center sm:items-start leading-tight filter drop-shadow">
              <span
                className={`font-heading font-black text-sm sm:text-base tracking-widest uppercase ${
                  session.isSuccess ? 'text-red-400' : 'text-emerald-400'
                }`}
              >
                {session.isSuccess ? '🔥 MUTINY SUCCEEDED — CAPTAIN OVERTHROWN!' : '🛡️ MUTINY FAILED — CAPTAIN PREVAILS!'}
              </span>
              <span className="font-heading text-parchment-dim text-xs tracking-wide">
                {session.isSuccess
                  ? `${session.winnerNickname || 'The New Captain'} takes the helm with ${session.winningGuns || 0} guns.`
                  : 'The mutineers failed to muster enough firepower to overthrow the command.'}
              </span>
            </div>

            {/* Captain Confirmation Action Button */}
            {isCaptain ? (
              <button
                type="button"
                onClick={() => {
                  SoundEngine.playBell();
                  if (typeof onConfirmOutcome === 'function') {
                    onConfirmOutcome();
                  }
                }}
                className="relative h-[80%] aspect-[760/170] p-0 bg-transparent border-0 cursor-pointer hover:scale-105 active:scale-95 transition-transform flex items-center justify-center"
              >
                <img
                  src={btnRatifyCommandPng}
                  alt="Ratify"
                  className="w-full h-full object-fill filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)]"
                />
                <span className="absolute font-heading font-black text-gold text-xs sm:text-sm tracking-wider uppercase">
                  {session.isSuccess ? 'APPOINT NEW NAVIGATION TEAM' : 'PROCEED WITH NAVIGATION'}
                </span>
              </button>
            ) : (
              <span className="font-heading text-parchment-dim text-xs sm:text-sm tracking-wide animate-pulse">
                Waiting for Captain ({captainPlayer.nickname || 'Captain'}) to ratify outcome and proceed...
              </span>
            )}
          </div>
        )}

        {/* SUB-PHASE 3: MUTINY_TIE_BREAKER */}
        {gamePhase === 'MUTINY_TIE_BREAKER' && (
          <div className="flex flex-col items-center justify-center text-center p-2 filter drop-shadow">
            <span className="font-heading font-black text-purple-300 text-sm sm:text-base tracking-widest uppercase">
              ⚔️ STANDOFF TIE-BREAKER — CHAIN ELIMINATION
            </span>
            <span className="font-heading text-parchment-dim text-xs sm:text-sm tracking-wide">
              {session.currentChooser === me.id
                ? 'YOU ARE THE DECISIVE CHOOSER! Select a rival candidate above to eliminate from the race.'
                : `Waiting for decisive chooser (${currentChooser?.nickname || 'Chooser'}) to eliminate a rival candidate...`}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default MutinyBoard;
