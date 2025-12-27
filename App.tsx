
import React, { useState } from 'react';
import { GameState } from './types.ts';
import Intro from './components/Intro.tsx';
import LoveMeterGame from './components/LoveMeterGame.tsx';
import ApologyGenerator from './components/ApologyGenerator.tsx';
import FinalDecision from './components/FinalDecision.tsx';
import ForgivenScreen from './components/ForgivenScreen.tsx';

const APOLOGY_MESSAGE = `Anh biết là cứ lâu lâu anh lại làm em bé buồn bằng cách này hoặc cách khác. Dù là vô ý thui nhưng mà anh thật lòng hong muốn như vị. Để em bé tha lỗi cho anh, anh xin đưa ra những biện pháp khắc phục với lỗi lầm buổi tối như sau:

❤️ Nếu thật sự đã quá buồn ngủ, phải nhắn em trước, nếu chờ em được thì anh sẽ kiếm chuyện làm, hong nằm nữa ạ vì nằm rất dễ ngủ. Anh xin lỗi em bé nhiều.

❤️ Anh đã bật chuông thông báo cuộc gọi, tắt tiếng ting ting tin nhắn (vì đặc thù i lèm nên anh hơi ngại tiếng nài, nay đã biết cách tắt ạ hic). Như dị anh sẽ nghe được điện thoại khi em cần, hong để tình trạng như hôm qua nữa a. Anh xin lỗi em bé nhiều.

Anh hứa hong làm em buồn vì những chuyện như vị nựa ạ. Em bé ơi dui lên dui lên nho. Anh yêu em lắm ớ ạ. Xin lỗi emm bé nhiều ạ.`;

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.INTRO);
  const [nickname, setNickname] = useState('em bé Lệ Vi');
  const [reason, setReason] = useState('');
  const [aiMessage, setAiMessage] = useState(APOLOGY_MESSAGE);

  const handleStart = (name: string, fault: string) => {
    setNickname(name);
    setReason(fault);
    setGameState(GameState.MINI_GAME);
  };

  const handleGameComplete = () => {
    setGameState(GameState.AI_APOLOGY);
  };

  const handleApologyReady = (msg: string) => {
    // We use the generated message if AI works, or fallback to our fixed message
    if (msg && msg.length > 50) {
        setAiMessage(msg);
    }
    setGameState(GameState.FINAL_DECISION);
  };

  const handleForgive = () => {
    setGameState(GameState.FORGIVEN);
  };

  return (
    <div className="h-screen w-full max-w-md mx-auto relative overflow-hidden bg-gradient-to-b from-pink-100 to-rose-200 shadow-2xl">
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-10 left-10 text-pink-400 text-4xl animate-pulse">❤️</div>
        <div className="absolute bottom-20 right-10 text-rose-400 text-3xl animate-bounce">💖</div>
        <div className="absolute top-1/2 left-5 text-pink-300 text-2xl">✨</div>
      </div>

      <main className="h-full w-full flex flex-col items-center justify-center p-6 relative z-10">
        {gameState === GameState.INTRO && (
          <Intro onStart={handleStart} />
        )}

        {gameState === GameState.MINI_GAME && (
          <LoveMeterGame onComplete={handleGameComplete} />
        )}

        {gameState === GameState.AI_APOLOGY && (
          <ApologyGenerator 
            nickname={nickname} 
            reason={reason} 
            onComplete={handleApologyReady} 
          />
        )}

        {gameState === GameState.FINAL_DECISION && (
          <FinalDecision message={aiMessage} onForgive={handleForgive} />
        )}

        {gameState === GameState.FORGIVEN && (
          <ForgivenScreen nickname={nickname} />
        )}
      </main>
    </div>
  );
};

export default App;
