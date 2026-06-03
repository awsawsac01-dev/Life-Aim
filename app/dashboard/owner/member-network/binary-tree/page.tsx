"use client";

import React, { useCallback, useMemo, useState } from "react";
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  addEdge,
  useEdgesState,
  useNodesState,
  Connection,
  Edge,
  MarkerType,
  Position,
  Handle,
} from "reactflow";

import "reactflow/dist/style.css";

import { DashboardSidebar } from "@/components/DashboardSidebar";

import {
  Search,
  Plus,
  Minus,
  Crown,
  Sparkles,
  MoreVertical,
} from "lucide-react";

const initialNodes = [
  {
    id: "1",
    type: "premiumNode",
    position: { x: 0, y: 250 },
    data: {
      nodeId: "1",
      name: "LIFE AIM MULTI TRADE",
      userId: "LA100001",
      rank: "Diamond",
      amount: "50/50 pc",
      active: true,
      level: 1,
      expanded: true,
      parentId: null,
    },
  },

  {
    id: "2",
    type: "premiumNode",
    position: { x: 700, y: 0 },
    data: {
      nodeId: "2",
      name: "SM Shafi",
      userId: "LA183474",
      rank: "Gold",
      amount: "30 pc",
      active: true,
      level: 2,
      expanded: true,
      parentId: "1",
    },
  },

  {
    id: "3",
    type: "premiumNode",
    position: { x: 700, y: 500 },
    data: {
      nodeId: "3",
      name: "Basha",
      userId: "LA588550",
      rank: "Gold",
      amount: "50/50 pc",
      active: true,
      level: 2,
      expanded: true,
      parentId: "1",
    },
  },

  {
    id: "4",
    type: "premiumNode",
    position: { x: 1400, y: -150 },
    data: {
      nodeId: "4",
      name: "Umar",
      userId: "LA867797",
      rank: "Silver",
      amount: "10 pc",
      active: true,
      level: 3,
      expanded: true,
      parentId: "2",
    },
  },

  {
    id: "5",
    type: "premiumNode",
    position: { x: 1400, y: 180 },
    data: {
      nodeId: "5",
      name: "Siddiq",
      userId: "LA147344",
      rank: "Silver",
      amount: "10 pc",
      active: true,
      level: 3,
      expanded: true,
      parentId: "2",
    },
  },

  {
    id: "6",
    type: "premiumNode",
    position: { x: 1400, y: 500 },
    data: {
      nodeId: "6",
      name: "Rafi",
      userId: "LA005526",
      rank: "Silver",
      amount: "10 kg",
      active: true,
      level: 3,
      expanded: true,
      parentId: "3",
    },
  },
];

const initialEdges = [
  {
    id: "e1-2",
    source: "1",
    target: "2",
  },

  {
    id: "e1-3",
    source: "1",
    target: "3",
  },

  {
    id: "e2-4",
    source: "2",
    target: "4",
  },

  {
    id: "e2-5",
    source: "2",
    target: "5",
  },

  {
    id: "e3-6",
    source: "3",
    target: "6",
  },
];

function PremiumNode({ data }: any) {
  const hasChildren = data.hasChildren;

  return (
    <>
      <Handle
        type="target"
        position={Position.Left}
        style={{
          width: 14,
          height: 14,
          background: "#ff7a00",
          border: "3px solid white",
        }}
      />

      <div className="group relative w-[420px] rounded-[34px] border border-white/60 bg-white/90 backdrop-blur-xl overflow-hidden shadow-[0_15px_70px_rgba(0,0,0,0.08)] hover:shadow-[0_25px_90px_rgba(255,122,0,0.18)] transition-all duration-500">
        {/* GLOW */}
        <div className="absolute inset-0 bg-gradient-to-br from-orange-50/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />

        {/* TOP BAR */}
        <div className="h-[7px] bg-gradient-to-r from-[#ff7a00] via-[#ff9838] to-[#ffb067]" />

        <div className="relative p-7">
          {/* HEADER */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-5 min-w-0">
              {/* IMAGE */}
              <div className="relative shrink-0">
                <div className="absolute inset-0 rounded-[30px] bg-orange-300 blur-2xl opacity-30 group-hover:opacity-60 transition-all" />

                <div className="relative w-[90px] h-[90px] rounded-[28px] overflow-hidden border-[4px] border-white shadow-2xl">
                  <img
                    src={`https://i.pravatar.cc/400?u=${data.userId}`}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>

                <div
                  className={`absolute bottom-0 right-0 w-6 h-6 rounded-full border-[4px] border-white ${
                    data.active ? "bg-green-500" : "bg-red-500"
                  }`}
                />
              </div>

              {/* INFO */}
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="text-[22px] font-black tracking-tight text-[#111827] truncate">
                    {data.name}
                  </h2>

                  <div className="h-7 px-3 rounded-xl bg-orange-50 text-[#ff7a00] text-[11px] font-bold flex items-center gap-1">
                    <Sparkles size={12} />
                    PRO
                  </div>
                </div>

                <p className="text-sm text-gray-400 mt-1 font-medium">
                  {data.userId}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <div className="px-4 py-2 rounded-xl bg-[#f4f7fb] text-[#111827] text-xs font-semibold">
                    {data.amount}
                  </div>

                  <div
                    className={`px-4 py-2 rounded-xl text-xs font-semibold ${
                      data.active
                        ? "bg-green-50 text-green-600"
                        : "bg-red-50 text-red-500"
                    }`}
                  >
                    {data.active ? "Active" : "Inactive"}
                  </div>

                  <div className="px-4 py-2 rounded-xl bg-orange-50 text-[#ff7a00] text-xs font-semibold flex items-center gap-1">
                    <Crown size={12} />
                    {data.rank}
                  </div>
                </div>
              </div>
            </div>

            {/* ACTION BUTTONS */}
            <div className="flex items-center gap-2">
              {hasChildren && (
                <button
                  onClick={() => data.toggleNode(data.nodeId)}
                  className="w-11 h-11 rounded-2xl bg-[#f6f8fb]  text-white bg-black border-black hover:bg-black hover:text-white flex items-center justify-center transition-all duration-300 shrink-0"
                >
                  {data.expanded ? <Minus size={18} /> : <Plus size={18} />}
                </button>
              )}

              <button className="w-11 h-11 rounded-2xl bg-[#f6f8fb] hover:bg-black hover:text-white flex items-center justify-center transition-all duration-300 shrink-0">
                <MoreVertical size={18} />
              </button>
            </div>
          </div>

          {/* STATS */}
          <div className="mt-7 grid grid-cols-2 gap-4">
            {[
              ["Team", "248"],
              ["Income", "₹48K"],
              ["Bonus", "₹12K"],
              ["Growth", "+18%"],
            ].map((item, index) => (
              <div
                key={index}
                className="rounded-[22px] bg-[#f8fafc] border border-black/[0.03] p-4"
              >
                <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold">
                  {item[0]}
                </p>

                <h4 className="text-[22px] font-black text-[#111827] mt-2">
                  {item[1]}
                </h4>
              </div>
            ))}
          </div>

          {/* FOOTER */}
          <div className="mt-7 pt-5 border-t border-black/5 flex items-center justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <div className="h-10 px-4 rounded-xl bg-black text-white text-xs font-semibold flex items-center">
                Level {data.level}
              </div>

              <div className="h-10 px-4 rounded-xl bg-[#f5f7fa] text-[#111827] text-xs font-semibold flex items-center">
                REF ID: RF1022
              </div>
            </div>

            <button className="h-11 px-5 rounded-2xl bg-gradient-to-r from-[#ff7a00] to-[#ff9838] text-white text-sm font-semibold hover:scale-[1.03] active:scale-[0.98] transition-all duration-300">
              View Profile
            </button>
          </div>
        </div>
      </div>

      <Handle
        type="source"
        position={Position.Right}
        style={{
          width: 14,
          height: 14,
          background: "#ff7a00",
          border: "3px solid white",
        }}
      />
    </>
  );
}

export default function PremiumWorkflowTree() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);

  const [edges, setEdges, onEdgesChange] = useEdgesState(
    initialEdges.map((edge) => ({
      ...edge,
      type: "smoothstep",
      animated: true,
      markerEnd: {
        type: MarkerType.ArrowClosed,
        color: "#ff7a00",
      },
      style: {
        stroke: "#ff7a00",
        strokeWidth: 3,
      },
    })),
  );

  // TOGGLE NODE
  const toggleNode = (nodeId: string) => {
    const currentNode = nodes.find((n) => n.id === nodeId);

    if (!currentNode) return;

    const nextExpanded = !currentNode.data.expanded;

    // GET ALL CHILDREN RECURSIVELY
    const getAllChildren = (parentId: string): string[] => {
      const directChildren = edges
        .filter((e) => e.source === parentId)
        .map((e) => e.target);

      let allChildren = [...directChildren];

      directChildren.forEach((childId) => {
        allChildren = [...allChildren, ...getAllChildren(childId)];
      });

      return allChildren;
    };

    const allChildrenIds = getAllChildren(nodeId);

    // UPDATE NODES
    setNodes((nds) =>
      nds.map((node) => {
        // MAIN NODE
        if (node.id === nodeId) {
          return {
            ...node,
            data: {
              ...node.data,
              expanded: nextExpanded,
            },
          };
        }

        // CHILD NODES
        if (allChildrenIds.includes(node.id)) {
          return {
            ...node,
            hidden: !nextExpanded,
            data: {
              ...node.data,
              expanded: nextExpanded ? node.data.expanded : false,
            },
          };
        }

        return node;
      }),
    );

    // UPDATE EDGES
    setEdges((eds) =>
      eds.map((edge) => {
        if (allChildrenIds.includes(edge.target) || edge.source === nodeId) {
          return {
            ...edge,
            hidden: !nextExpanded,
          };
        }

        return edge;
      }),
    );
  };

  // CONNECT
  const onConnect = useCallback(
    (params: Edge | Connection) =>
      setEdges((eds) =>
        addEdge(
          {
            ...params,
            type: "smoothstep",
            animated: true,
            markerEnd: {
              type: MarkerType.ArrowClosed,
              color: "#ff7a00",
            },
            style: {
              stroke: "#ff7a00",
              strokeWidth: 3,
            },
          },
          eds,
        ),
      ),
    [setEdges],
  );

  // NODE TYPES
  const nodeTypes = useMemo(
    () => ({
      premiumNode: PremiumNode,
    }),
    [],
  );

  // ENHANCE NODES
  const enhancedNodes = useMemo(() => {
    return nodes.map((node) => {
      const hasChildren = edges.some((e) => e.source === node.id);

      return {
        ...node,
        data: {
          ...node.data,
          hasChildren,
          toggleNode,
        },
      };
    });
  }, [nodes, edges]);

  return (
    <div className="flex min-h-screen bg-[#f3f5f9] overflow-hidden">
      <DashboardSidebar role="owner" />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* HEADER */}
        <div className="relative overflow-hidden border-b border-black/5  backdrop-blur-xl">
          <div className="absolute top-[-120px] right-[-100px] w-[320px] h-[320px] rounded-full bg-orange-100 blur-3xl opacity-60" />

          <div className="relative px-6 md:px-10 py-7">
            <div className="flex flex-col 2xl:flex-row 2xl:items-center 2xl:justify-between gap-6">
              <div>
                <h1 className="mt-5 text-[42px] md:text-[42px] leading-[0.9] font-black tracking-[-0.04em] text-[#111827]">
                  Binary Tree
                </h1>
              </div>

              {/* RIGHT */}
              <div className="flex flex-wrap items-center gap-3">
                <div className="relative w-full sm:w-[340px]">
                  <Search
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    placeholder="Search member..."
                    className="w-full h-12 rounded-2xl border border-black text-black bg-white pl-11 pr-4 text-sm outline-none shadow-sm focus:border-[#ff7a00] transition-all"
                  />
                </div>

                <button className="w-12 h-12 rounded-2xl border border-black text-black bg-white flex items-center justify-center hover:bg-black hover:text-white shadow-sm transition-all duration-300">
                  <Plus size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* FLOW */}
        <div className="flex-1">
          <ReactFlow
            nodes={enhancedNodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            nodeTypes={nodeTypes}
            fitView
            proOptions={{ hideAttribution: true }}
            defaultEdgeOptions={{
              type: "smoothstep",
            }}
          >
            <Background gap={30} size={1} color="rgba(0,0,0,0.08)" />

            <Controls />

            <MiniMap
              pannable
              zoomable
              className="!bg-white !border !border-black/10 !rounded-2xl"
            />
          </ReactFlow>
        </div>
      </div>
    </div>
  );
}
