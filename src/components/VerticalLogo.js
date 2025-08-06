import React from 'react';

export default function VerticalLogo() {
  return (
    // Add a temporary border here to see the component's space
    <div className="flex md:hidden w-25 items-center justify-left ">
      <h1
        className="text-7xl font-bold -rotate-90 -translate-x-25"
        style={{ color: 'rgba(102, 204, 102, 0.6)' }}
      >
        dis4dat
      </h1>
    </div>
  );
}

