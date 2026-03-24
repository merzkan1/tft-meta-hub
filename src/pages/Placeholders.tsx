const PlaceholderPage = ({ title, description }: { title: string, description: string }) => {
    return (
        <div className="flex flex-col items-center justify-center h-full min-h-[60vh] text-center p-8">
            <h1 className="text-4xl font-black text-white mb-4 tracking-tight drop-shadow-md">{title}</h1>
            <p className="text-lg text-white/60 max-w-lg mx-auto">{description}</p>

            {/* Decorative TFT Element */}
            <div className="mt-12 opacity-20">
                <div className="w-32 h-32 border-4 border-tier-x rounded-full flex items-center justify-center animate-pulse">
                    <div className="w-16 h-16 bg-tier-x rounded-full blur-xl"></div>
                </div>
            </div>
        </div>
    );
};

export const Builder = () => <PlaceholderPage title="Team Builder" description="Drag and drop champions to create your ultimate composition. Features a live hexboard, dynamic trait calculation, and item recommendations." />
export const Items = () => <PlaceholderPage title="Items Database" description="Explore every craftable, radiant, and artifact item in Set 16. See full stat breakdowns and who uses them best." />
export const Augments = () => <PlaceholderPage title="Augments Guide" description="Browse all Silver, Gold, and Prismatic augments. Filter by stage and see playrate/winrate statistics." />
export const StudyHall = () => <PlaceholderPage title="Study Hall" description="Learn the mechanics of Set 16. Read deep-dive guides, listen to the TFT Academy podcast, and improve your fundamentals." />
