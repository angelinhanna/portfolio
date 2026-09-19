import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import './SkillNetwork.css';

const SKILL_NODES = [
  { id: 'java', name: 'Java', x: 50, y: 30, connections: ['dsa', 'spring'] },
  { id: 'python', name: 'Python', x: 50, y: 70, connections: ['ai', 'ml'] },
  { id: 'javascript', name: 'JavaScript', x: 20, y: 50, connections: ['react'] },
  { id: 'react', name: 'React', x: 35, y: 50, connections: ['javascript'] },
  { id: 'spring', name: 'Spring Boot', x: 65, y: 35, connections: ['java'] },
  { id: 'dsa', name: 'DSA', x: 65, y: 20, connections: ['java'] },
  { id: 'sql', name: 'SQL', x: 80, y: 50, connections: ['database'] },
  { id: 'mongodb', name: 'MongoDB', x: 80, y: 65, connections: ['database'] },
  { id: 'database', name: 'Database', x: 75, y: 57, connections: ['sql', 'mongodb'] },
  { id: 'ai', name: 'AI/ML', x: 35, y: 75, connections: ['python'] },
  { id: 'ml', name: 'Machine Learning', x: 50, y: 85, connections: ['python', 'ai'] },
];

const SkillNetwork = () => {
  const [hoveredNode, setHoveredNode] = useState(null);
  const containerRef = useRef(null);

  const getConnectedNodes = (nodeId) => {
    const node = SKILL_NODES.find(n => n.id === nodeId);
    return node ? node.connections : [];
  };

  const isRelated = (nodeId, hoveredId) => {
    if (!hoveredId) return true;
    const connected = getConnectedNodes(hoveredId);
    return connected.includes(nodeId) || nodeId === hoveredId;
  };

  return (
    <div className="skill-network-container" ref={containerRef}>
      <div className="network-canvas">
        {/* Connection Lines */}
        <svg className="network-lines">
          {SKILL_NODES.map((node) =>
            node.connections.map((connId) => {
              const connectedNode = SKILL_NODES.find(n => n.id === connId);
              if (!connectedNode) return null;
              
              const isHighlighted = hoveredNode && 
                (node.id === hoveredNode || connId === hoveredNode);
              
              return (
                <line
                  key={`${node.id}-${connId}`}
                  x1={`${node.x}%`}
                  y1={`${node.y}%`}
                  x2={`${connectedNode.x}%`}
                  y2={`${connectedNode.y}%`}
                  className={`network-line ${isHighlighted ? 'highlighted' : ''}`}
                />
              );
            })
          )}
        </svg>

        {/* Skill Nodes */}
        {SKILL_NODES.map((node) => (
          <motion.div
            key={node.id}
            className={`skill-node ${hoveredNode === node.id ? 'active' : ''} ${
              hoveredNode && !isRelated(node.id, hoveredNode) ? 'dimmed' : ''
            }`}
            style={{
              left: `${node.x}%`,
              top: `${node.y}%`,
            }}
            onMouseEnter={() => setHoveredNode(node.id)}
            onMouseLeave={() => setHoveredNode(null)}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: Math.random() * 0.5, duration: 0.4 }}
            whileHover={{ scale: 1.15 }}
          >
            <div className="node-content">
              <span className="node-name">{node.name}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Mobile Fallback - Grid View */}
      <div className="skill-network-mobile">
        <div className="mobile-skill-grid">
          {SKILL_NODES.map((node) => (
            <div key={node.id} className="mobile-skill-item">
              <span className="mobile-skill-name">{node.name}</span>
              {node.connections.length > 0 && (
                <div className="mobile-skill-connections">
                  <span className="connections-label">Related:</span>
                  {node.connections.map(connId => {
                    const connNode = SKILL_NODES.find(n => n.id === connId);
                    return connNode ? (
                      <span key={connId} className="connection-tag">{connNode.name}</span>
                    ) : null;
                  })}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SkillNetwork;
