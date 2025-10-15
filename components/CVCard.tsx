import React, { useEffect } from 'react';

interface CVCardProps {
    onNameClick: () => void;
    onAddressClick: () => void;
    onCoverLetterClick: () => void;
}

// Add CSS for pseudo-elements to reduce DOM nodes and improve performance
const pseudoElementStyles = `
.card-blur-effects::before, .card-blur-effects::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 1.5rem; /* Tailwind's rounded-3xl */
    pointer-events: none;
    z-index: 1;
}
.card-blur-effects::before {
    border: 2px solid rgba(221, 132, 72, 0.6);
    filter: blur(4px); /* Tailwind's blur-sm */
}
.card-blur-effects::after {
    border: 2px solid rgb(221, 132, 72);
    filter: blur(16px); /* Tailwind's blur-md */
}
`;


const CVCard: React.FC<CVCardProps> = ({ onNameClick, onAddressClick, onCoverLetterClick }) => {
    // Inject styles for performance optimization on mount
    useEffect(() => {
        const styleSheet = document.createElement("style");
        styleSheet.type = 'text/css';
        styleSheet.innerText = pseudoElementStyles;
        document.head.appendChild(styleSheet);

        // Cleanup on component unmount
        return () => {
            if (document.head.contains(styleSheet)) {
                document.head.removeChild(styleSheet);
            }
        };
    }, []);

    // A simplified representation of the multiple background-image layers and gradients
    const cardContainerBg = {
        background: 'linear-gradient(-30deg, rgba(221, 132, 72, 0.2), transparent, rgba(221, 132, 72, 0.2)), linear-gradient(to bottom, #181818, #181818)'
    };
    
    // Style to hint browser about upcoming animation for performance
    const filterAnimationStyle = {
        willChange: 'filter' as const
    };

    return (
        <div className="p-0.5 rounded-3xl relative" style={cardContainerBg}>
            <div className="relative card-blur-effects">
                <div className="border-2 border-[#dd8448]/50 rounded-3xl p-px">
                    <div 
                        className="w-[30rem] h-[45rem] max-w-[90vw] md:max-w-full md:max-h-[85vh] rounded-3xl border-2 border-[#dd8448] -mt-0.5 -ml-0.5 [filter:url(#🌀↖️)]"
                        style={filterAnimationStyle}
                    ></div>
                </div>
                {/* The two blur divs that were here are now replaced by ::before and ::after pseudo-elements for better performance */}
            </div>
            
            <div className="absolute inset-0 w-full h-full rounded-3xl opacity-100 mix-blend-overlay scale-110 blur-xl bg-gradient-to-tr from-white via-transparent to-white pointer-events-none"></div>
            <div className="absolute inset-0 w-full h-full rounded-3xl opacity-50 mix-blend-overlay scale-110 blur-xl bg-gradient-to-tr from-white via-transparent to-white pointer-events-none"></div>

            <div className="absolute -z-10 inset-0 w-full h-full rounded-3xl blur-2xl scale-110 opacity-30 bg-gradient-to-tr from-[#dd8448] via-transparent to-[#dd8448] pointer-events-none"></div>

            <div className="absolute inset-0 w-full h-full flex flex-col p-8 md:p-10 overflow-y-auto text-sm leading-relaxed 
                           scrollbar-thin scrollbar-track-white/5 scrollbar-thumb-white/20 hover:scrollbar-thumb-white/40">
                <div className="text-gray-200">
                    <h1 onClick={onNameClick} className="text-4xl font-semibold mb-2 text-white cursor-pointer transition-colors duration-300 hover:text-[#dd8448]" style={{ textShadow: '0 0 5px #dd8448' }}>
                        František Kalášek
                    </h1>
                    <div className="mb-4">
                        <p><strong>Telefon:</strong> <a href="tel:+420722426195" className="text-[#dd8448] font-medium hover:underline"> +420 722 426 195</a></p>
                        <p><strong>E-mail:</strong> <a href="mailto:fandakalasek@icloud.com" className="text-[#dd8448] font-medium hover:underline">fandakalasek@icloud.com</a></p>
                        <p onClick={onAddressClick} className="cursor-pointer transition-colors duration-300 hover:text-[#dd8448]"><strong>Adresa:</strong> Javorek 54, 592 03, Česká republika</p>
                        <p><strong>Portfolio:</strong> <a href="https://topwnz.com" target="_blank" rel="noopener noreferrer" className="text-[#dd8448] font-medium hover:underline">topwnz.com</a></p>
                        <p><strong>GitHub:</strong> <a href="https://github.com/PwnZ-QQ" target="_blank" rel="noopener noreferrer" className="text-[#dd8448] font-medium hover:underline">github.com/PwnZ-QQ</a></p>
                    </div>

                    <div className="my-4">
                        <div className="flex gap-4 mb-4">
                            <a href="https://facebook.com/topwnz" target="_blank" title="Facebook" rel="noopener noreferrer" className="text-gray-300 transition-all duration-300 hover:text-[#dd8448] hover:scale-110"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v7.028C18.343 21.128 22 16.991 22 12c0-5.523-4.477-10-10-10z"/></svg></a>
                            <a href="https://instagram.com/pwnz.qq" target="_blank" title="Instagram" rel="noopener noreferrer" className="text-gray-300 transition-all duration-300 hover:text-[#dd8448] hover:scale-110"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path d="M12 2c-2.717 0-3.056.01-4.122.06-1.065.05-1.79.217-2.428.465a4.898 4.898 0 0 0-1.772 1.153 4.902 4.902 0 0 0-1.153 1.772c-.247.637-.415 1.363-.465 2.428C2.01 8.944 2 9.283 2 12s.01 3.056.06 4.122c.05 1.065.218 1.79.465 2.428a4.898 4.898 0 0 0 1.153 1.772 4.902 4.902 0 0 0 1.772 1.153c.637.247 1.363.415 2.428.465C8.944 21.99 9.283 22 12 22s3.056-.01 4.122-.06c1.065-.05 1.79-.218 2.428-.465a4.898 4.898 0 0 0 1.772-1.153 4.902 4.902 0 0 0 1.153-1.772c.247-.637.415-1.363.465-2.428.056-1.066.06-1.405.06-4.122s-.004-3.056-.06-4.122c-.05-1.065-.218-1.79-.465-2.428a4.898 4.898 0 0 0-1.153-1.772 4.902 4.902 0 0 0-1.772-1.153c-.637-.247-1.363-.415-2.428-.465C15.056 2.01 14.717 2 12 2zm0 1.802c2.67 0 2.987.01 4.042.059 1.02.048 1.58.212 1.95.368.513.22.86.495 1.25.885.39.39.664.737.885 1.25.156.37.32 1.012.368 1.95.049 1.055.059 1.372.059 4.042s-.01 2.987-.059 4.042c-.048 1.02-.212 1.58-.368 1.95-.22.513-.495.86-.885 1.25-.39.39-.737.664-1.25.885-.37.156-1.012.32-1.95.368-1.055.049-1.372.059-4.042.059s-2.987-.01-4.042-.059c-1.02-.048-1.58-.212-1.95-.368-.513-.22-.86-.495-1.25-.885-.39-.39-.664-.737-.885-1.25-.156-.37-.32-1.012-.368-1.95C4.01 15.057 4 14.717 4 12s.01-2.987.059-4.042c.048-1.02.212-1.58.368-1.95.22-.513.495-.86.885-1.25.39-.39.737.664 1.25-.885.37-.156 1.012.32 1.95-.368C9.013 3.812 9.33 3.802 12 3.802zM12 8.25a3.75 3.75 0 1 0 0 7.5 3.75 3.75 0 0 0 0-7.5zm0 1.802a1.948 1.948 0 1 1 0 3.896 1.948 1.948 0 0 1 0-3.896zM18.197 5.06a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5z"/></svg></a>
                            <a href="https://wa.me/420722426195" target="_blank" title="WhatsApp" rel="noopener noreferrer" className="text-gray-300 transition-all duration-300 hover:text-[#dd8448] hover:scale-110"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path d="M16.6 14.2c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.2-.6.8-.8 1-.1.2-.3.2-.5.1-.2-.1-1-.4-1.9-1.2-.7-.6-1.2-1.4-1.3-1.6-.1-.2 0-.4.1-.5.1-.1.2-.2.4-.4.1-.1.2-.2.3-.4.1-.2.1-.3 0-.4-.1-.1-.6-1.4-.8-2-.2-.5-.4-.5-.5-.5h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9s.8 2.2 1 2.4c.1.1 1.5 2.3 3.7 3.2.5.2.9.4 1.2.5.5.1.9.1 1.2.1.4 0 1.1-.5 1.3-.9.2-.5.2-.9.1-1-.1-.1-.2-.2-.4-.3zm-4.7 5.5C7.2 19.7 4 16.6 4 12.2 4 7.9 7.2 4.8 11.9 4.8c2.2 0 4.3.9 5.8 2.4 1.6 1.5 2.4 3.6 2.4 5.8 0 4.4-3.2 7.5-7.5 7.5zM20.5 3.4C18.4 1.3 15.3 0 11.9 0 5.4 0 0 5.3 0 11.9c0 2.1.6 4.2 1.6 6l-1.6 5.8 6-1.6c1.8 1 3.8 1.5 5.9 1.5h.1c6.5 0 11.8-5.3 11.8-11.8 0-3.4-1.3-6.5-3.4-8.5z"/></svg></a>
                        </div>
                        <div className="relative group mt-4 text-center">
                             <button onClick={onCoverLetterClick} className="inline-block text-gray-300 transition-all duration-300 hover:text-[#dd8448] hover:scale-110">
                               <svg xmlns="http://www.w3.org/2000/svg" height="24" viewBox="0 -960 960 960" width="24" fill="currentColor" className="w-6 h-6">
                                    <path d="m480-80-40-160-160-40 160-40 40-160 40 160 160 40-160 40-40 160Zm0-240-30-120-120-30 120-30 30-120 30 120 120 30-120 30-30 120Zm-320 80-40-160-160-40 160-40 40-160 40 160 160 40-160 40-40 160Z"/>
                                </svg>
                            </button>
                            <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max whitespace-nowrap px-3 py-1.5 text-xs font-semibold text-white bg-gray-900/80 rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none backdrop-blur-sm">
                                Hello, AI World!
                            </span>
                        </div>
                    </div>

                    <h2 className="text-2xl font-medium mt-6 mb-3 border-b border-[#dd8448]/30 pb-1 text-[#dd8448]">Profesní profil</h2>
                    <p className="text-gray-300 opacity-90">Zkušený profesionál s dlouholetou praxí v nákladní dopravě a výrobě. Spolehlivý řidič s nulovou nehodovostí, schopný efektivní koordinace a důsledného dodržování standardů BOZP. Aktivně rozvíjím technické dovednosti v oblasti webového vývoje a programování. Kombinuji praktickou zkušenost s technickým myšlením a zájmem o nové technologie.</p>

                    <h2 className="text-2xl font-medium mt-6 mb-3 border-b border-[#dd8448]/30 pb-1 text-[#dd8448]">Pracovní zkušenosti</h2>
                    <div className="space-y-4">
                        <div>
                            <h3 className="text-lg font-bold text-gray-100">Dělník ve výrobě</h3>
                            <p className="italic opacity-70 text-sm mb-1">GAMA GROUP a.s., Jimramov | 03/2025 – 09/2025</p>
                            <ul className="list-disc list-inside space-y-1 pl-2 text-gray-300">
                                <li>Obsluha výrobních strojů a zařízení dle SOP</li>
                                <li>Kontrola kvality hotových výrobků podle norem</li>
                                <li>Balení a příprava zboží k expedici</li>
                                <li>Důsledné dodržování BOZP a pracovních postupů</li>
                            </ul>
                        </div>
                         <div>
                            <h3 className="text-lg font-bold text-gray-100">Řidič nákladního vozidla</h3>
                            <p className="italic opacity-70 text-sm mb-1">BODOS Czechia a.s., Boskovice | 04/2024 – 03/2025</p>
                            <ul className="list-disc list-inside space-y-1 pl-2 text-gray-300">
                                <li>Mezinárodní přeprava v rámci ČR a EU</li>
                                <li>Bezpečné řízení a správa nákladu</li>
                                <li>Kontrola nakládky a vykládky</li>
                                <li>Vedení přepravní dokumentace</li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-gray-100">Řidič nákladního vozidla</h3>
                            <p className="italic opacity-70 text-sm mb-1">Jihozápadní Dřevařská spol. a.s., Sušice | 04/2023 – 04/2024</p>
                            <ul className="list-disc list-inside space-y-1 pl-2 text-gray-300">
                                <li>Specializovaná přeprava dřevní hmoty v náročném terénu</li>
                                <li>Nakládka a vykládka se zajištěním stability nákladu</li>
                                <li>Preventivní údržba vozidla a technické kontroly</li>
                            </ul>
                        </div>
                         <div>
                            <h3 className="text-lg font-bold text-gray-100">Řidič nákladního vozidla</h3>
                            <p className="italic opacity-70 text-sm mb-1">PETRA spol. s r.o., Hodonín | 05/2017 – 04/2023</p>
                            <ul className="list-disc list-inside space-y-1 pl-2 text-gray-300">
                                <li>Dlouhodobá přeprava dřeva a lesní hmoty po celé ČR</li>
                                <li>Obsluha a základní údržba lesovozu</li>
                                <li>Nulová nehodovost po celé období</li>
                            </ul>
                        </div>
                    </div>
                    
                    <h2 className="text-2xl font-medium mt-6 mb-3 border-b border-[#dd8448]/30 pb-1 text-[#dd8448]">Vzdělání</h2>
                     <div>
                        <h3 className="text-lg font-bold text-gray-100">Maturita – Zdravotnické lyceum</h3>
                        <p className="italic opacity-70 text-sm mb-1">Střední zdravotnická škola a Vyšší odborná škola zdravotnická · 2012</p>
                        <ul className="list-disc list-inside space-y-1 pl-2 text-gray-300">
                            <li>Silný základ v přírodních vědách a komunikaci</li>
                            <li>Rozvoj analytického myšlení a týmové spolupráce</li>
                        </ul>
                    </div>

                    <h2 className="text-2xl font-medium mt-6 mb-3 border-b border-[#dd8448]/30 pb-1 text-[#dd8448]">Dovednosti</h2>
                    <ul className="list-disc list-inside space-y-1 pl-2 text-gray-300">
                        <li><strong>Řízení a logistika:</strong> bezpečná a ekonomická jízda, plánování tras, vedení dokumentace</li>
                        <li><strong>Výroba:</strong> obsluha strojů, kontrola kvality, práce dle SOP, důraz na BOZP</li>
                        <li><strong>IT a technologie:</strong> HTML, CSS, JavaScript, Python, Git</li>
                        <li><strong>Kancelářské nástroje:</strong> MS Office, práce s tabulkami a dokumenty</li>
                        <li><strong>Měkké dovednosti:</strong> spolehlivost, samostatnost, pečlivost, komunikace, rychlé učení</li>
                    </ul>

                     <h2 className="text-2xl font-medium mt-6 mb-3 border-b border-[#dd8448]/30 pb-1 text-[#dd8448]">Jazyky</h2>
                     <ul className="list-disc list-inside space-y-1 pl-2 text-gray-300">
                        <li><strong>Čeština:</strong> rodilý mluvčí</li>
                        <li><strong>Angličtina:</strong> A2/B1</li>
                        <li><strong>Němčina:</strong> A1</li>
                    </ul>

                    <h2 className="text-2xl font-medium mt-6 mb-3 border-b border-[#dd8448]/30 pb-1 text-[#dd8448]">Oprávnění a certifikace</h2>
                     <ul className="list-disc list-inside space-y-1 pl-2 text-gray-300">
                        <li>Řidičský průkaz: C, CE</li>
                        <li>Profesní průkaz řidiče</li>
                        <li>Školení BOZP v dopravě i ve výrobě</li>
                    </ul>
                    
                     <h2 className="text-2xl font-medium mt-6 mb-3 border-b border-[#dd8448]/30 pb-1 text-[#dd8448]">Projekty a zájmy</h2>
                     <ul className="list-disc list-inside space-y-1 pl-2 text-gray-300">
                        <li><strong>Portfolio:</strong> moderní webové komponenty a UI prototypy (<a href="https://topwnz.com" target="_blank" className="text-[#dd8448] font-medium hover:underline">topwnz.com</a>)</li>
                        <li><strong>GitHub:</strong> ukázky kódu, drobné nástroje a skripty (<a href="https://github.com/PwnZ-QQ" target="_blank" className="text-[#dd8448] font-medium hover:underline">github.com/PwnZ-QQ</a>)</li>
                        <li><strong>Zájmy:</strong> turistika, programování, webový vývoj, UI/UX, nové technologie, open-source</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default CVCard;