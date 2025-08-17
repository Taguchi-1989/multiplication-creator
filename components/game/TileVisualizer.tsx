'use client';

import { FC } from 'react';

interface TileVisualizerProps {
  multiplicand: number;  // 被乗数（縦の数）
  multiplier: number;    // 乗数（横の数）
  className?: string;
  showTileNumbers?: boolean;  // タイルに番号を表示するかどうか
}

export const TileVisualizer: FC<TileVisualizerProps> = ({
  multiplicand,
  multiplier,
  className = '',
  showTileNumbers = false
}) => {
  // タイルのサイズ計算（レスポンシブ対応）
  const tileSize = Math.min(30, 300 / Math.max(multiplicand, multiplier));
  const gap = 2;
  const numberSpace = 20; // 数字表示のためのスペース
  
  // SVGの全体サイズ計算（数字表示スペースを含む）
  const svgWidth = multiplier * tileSize + (multiplier - 1) * gap + 40 + numberSpace;
  const svgHeight = multiplicand * tileSize + (multiplicand - 1) * gap + 40 + numberSpace;
  
  // タイルを生成
  const tiles = [];
  const tileNumbers = [];
  let tileCount = 1;
  
  for (let row = 0; row < multiplicand; row++) {
    for (let col = 0; col < multiplier; col++) {
      const x = 20 + numberSpace + col * (tileSize + gap);
      const y = 20 + numberSpace + row * (tileSize + gap);
      
      tiles.push(
        <rect
          key={`tile-${row}-${col}`}
          x={x}
          y={y}
          width={tileSize}
          height={tileSize}
          fill="#3B82F6"
          stroke="#FFFFFF"
          strokeWidth="2"
          rx="4"
          className="animate-fade-in"
          style={{
            animationDelay: `${(row * multiplier + col) * 0.1}s`
          }}
        />
      );
      
      // タイル番号を表示する場合
      if (showTileNumbers) {
        tileNumbers.push(
          <text
            key={`tile-num-${row}-${col}`}
            x={x + tileSize / 2}
            y={y + tileSize / 2 + 4} // +4 for vertical centering
            textAnchor="middle"
            fontSize={Math.min(10, tileSize * 0.4)}
            fill="#FFFFFF"
            fontWeight="bold"
            className="animate-fade-in"
            style={{
              animationDelay: `${(row * multiplier + col) * 0.1 + 0.2}s`
            }}
          >
            {tileCount}
          </text>
        );
        tileCount++;
      }
    }
  }

  // 横の数字（1, 2, 3, 4...）を生成
  const horizontalNumbers = [];
  for (let col = 0; col < multiplier; col++) {
    const x = 20 + numberSpace + col * (tileSize + gap) + tileSize / 2;
    const y = 15;
    
    horizontalNumbers.push(
      <text
        key={`h-num-${col}`}
        x={x}
        y={y}
        textAnchor="middle"
        fontSize="12"
        fill="#1F2937"
        fontWeight="bold"
        className="animate-fade-in"
        style={{
          animationDelay: `${col * 0.1}s`
        }}
      >
        {col + 1}
      </text>
    );
  }

  // 縦の数字（1, 2, 3...）を生成
  const verticalNumbers = [];
  for (let row = 0; row < multiplicand; row++) {
    const x = 15;
    const y = 20 + numberSpace + row * (tileSize + gap) + tileSize / 2 + 4; // +4 for vertical centering
    
    verticalNumbers.push(
      <text
        key={`v-num-${row}`}
        x={x}
        y={y}
        textAnchor="middle"
        fontSize="12"
        fill="#1F2937"
        fontWeight="bold"
        className="animate-fade-in"
        style={{
          animationDelay: `${row * 0.1}s`
        }}
      >
        {row + 1}
      </text>
    );
  }

  return (
    <div className={`flex flex-col items-center ${className}`}>
      <svg
        width={svgWidth}
        height={svgHeight}
        viewBox={`0 0 ${svgWidth} ${svgHeight}`}
        className="border-2 border-blue-200 rounded-lg bg-white shadow-lg"
      >
        {/* 横の数字 */}
        {horizontalNumbers}
        
        {/* 縦の数字 */}
        {verticalNumbers}
        
        {/* タイル */}
        {tiles}
        
        {/* タイル番号 */}
        {tileNumbers}
      </svg>
      
    </div>
  );
};