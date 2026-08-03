"use client";

export default function FloatingParticles() {
  return (
    <>
      {[...Array(15)].map((_, i) => (
        <span
          key={i}
          className="animate-float absolute rounded-full bg-yellow-300/20"
          style={{
            width: `${6 + Math.random() * 10}px`,
            height: `${6 + Math.random() * 10}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        />
      ))}
    </>
  );
}