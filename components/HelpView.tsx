import React from 'react';

const HelpView: React.FC = () => {
    return (
        <div className="max-w-3xl mx-auto py-12 space-y-16">
            <div className="text-center space-y-4">
                <h2 className="serif-heading text-5xl italic">Foundations & Logic</h2>
                <p className="text-anthro-muted text-lg">
                    Understanding the financial mechanics of our risk modeling framework.
                </p>
            </div>
            <div className="space-y-12">
                <section className="space-y-6">
                    <h3 className="serif-heading text-3xl italic">Metric Glossary</h3>
                    <div className="space-y-8">
                        {[
                            {
                                term: 'ALE (Annualized Loss Expectancy)',
                                def: 'The projected annual cost of a specific risk event. This is the cornerstone of risk quantification.',
                            },
                            {
                                term: 'SLE (Single Loss Expectancy)',
                                def: 'The total financial impact resulting from one occurrence of a risk event. Asset Value x Exposure Factor.',
                            },
                            {
                                term: 'ARO (Annual Rate of Occurrence)',
                                def: 'Expected frequency of occurrence per year. ARO < 1 represents events happening over multi-year cycles.',
                            },
                            {
                                term: 'ROSI (Return on Security Investment)',
                                def: 'The net value provided by a security control relative to its total cost of ownership.',
                            },
                        ].map((item, i) => (
                            <div key={i} className="group">
                                <p className="font-bold text-xs text-primary uppercase tracking-widest mb-1">
                                    {item.term}
                                </p>
                                <p className="text-anthro-text text-lg font-light leading-relaxed group-hover:text-anthro-text transition-colors">
                                    {item.def}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>
                <section className="p-10 bg-anthro-text text-white rounded-3xl space-y-6 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full -mr-10 -mt-10 blur-3xl"></div>
                    <h3 className="serif-heading text-3xl text-primary italic">Formula Transparency</h3>
                    <div className="space-y-4 relative z-10">
                        <p className="text-sm font-light text-anthro-border/70 mb-4">
                            Our methodology adheres to the NIST and FAIR standards for quantitative risk assessment.
                        </p>
                        <code className="block text-sm font-mono p-6 bg-white/5 rounded-2xl leading-loose border border-white/10">
                            SLE = Asset Value × Exposure Factor
                            <br />
                            ALE_initial = SLE × ARO
                            <br />
                            Risk Reduction = ALE_initial × Mitigation %<br />
                            Amortized Cost = Total Cost / Lifespan
                            <br />
                            ROSI = ((Risk Reduction - Amortized Cost) / Amortized Cost) × 100
                        </code>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default HelpView;
