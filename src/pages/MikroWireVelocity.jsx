import React from 'react';
import Layout from '../components/navigation/Layout';

const MikroWireVelocity = () => {
  return (
    <Layout>
      {/* Main Content */}
      <div className="pt-6 pb-12 px-6 lg:px-12 flex-1 w-full">
        <div className="max-w-5xl mx-auto">
          {/* Page Header */}
          <div className="mb-10 relative">
            <h1 className="text-4xl md:text-5xl font-headline font-bold tracking-tighter text-on-surface mb-2">MikroWire Velocity</h1>
            <p className="text-on-surface-variant max-w-2xl">High performance routing visualization and network status.</p>
            <div className="absolute -top-10 -right-20 w-64 h-64 bg-primary/10 blur-[100px] rounded-full -z-10 hidden md:block"></div>
          </div>

          <div className="bg-surface-container-low rounded-xl p-8 border border-outline-variant/10">
            <h2 className="text-xl font-headline font-bold mb-4">Velocity Monitor</h2>
            <p className="text-slate-400">This module is under construction according to DESIGN.md specifications.</p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default MikroWireVelocity;
