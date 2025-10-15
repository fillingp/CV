import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from '@google/genai';

// Hardcoded CV data to provide context to the AI
const cvData = `
Jméno: František Kalášek
Kontakt: Telefon: +420 722 426 195, E-mail: fandakalasek@icloud.com, Adresa: Javorek 54, 592 03, Česká republika
Portfolio: topwnz.com
GitHub: github.com/PwnZ-QQ

Profesní profil:
Zkušený profesionál s dlouholetou praxí v nákladní dopravě a výrobě. Spolehlivý řidič s nulovou nehodovostí, schopný efektivní koordinace a důsledného dodržování standardů BOZP. Aktivně rozvíjím technické dovednosti v oblasti webového vývoje a programování. Kombinuji praktickou zkušenost s technickým myšlením a zájmem o nové technologie.

Pracovní zkušenosti:
- Dělník ve výrobě, GAMA GROUP a.s., Jimramov (03/2025 – 09/2025): Obsluha výrobních strojů, kontrola kvality, balení, dodržování BOZP.
- Řidič nákladního vozidla, BODOS Czechia a.s., Boskovice (04/2024 – 03/2025): Mezinárodní přeprava, správa nákladu, vedení dokumentace.
- Řidič nákladního vozidla, Jihozápadní Dřevařská spol. a.s., Sušice (04/2023 – 04/2024): Přeprava dřevní hmoty v náročném terénu, údržba vozidla.
- Řidič nákladního vozidla, PETRA spol. s r.o., Hodonín (05/2017 – 04/2023): Dlouhodobá přeprava dřeva, obsluha lesovozu, nulová nehodovost.

Vzdělání:
- Maturita – Zdravotnické lyceum, Střední zdravotnická škola a Vyšší odborná škola zdravotnická (2012)

Dovednosti:
- Řízení a logistika: bezpečná a ekonomická jízda, plánování tras, vedení dokumentace.
- Výroba: obsluha strojů, kontrola kvality, práce dle SOP, důraz na BOZP.
- IT a technologie: HTML, CSS, JavaScript, Python, Git.
- Kancelářské nástroje: MS Office.
- Měkké dovednosti: spolehlivost, samostatnost, pečlivost, komunikace, rychlé učení.

Jazyky:
- Čeština: rodilý mluvčí
- Angličtina: A2/B1
- Němčina: A1

Oprávnění a certifikace:
- Řidičský průkaz: C, CE
- Profesní průkaz řidiče
- Školení BOZP v dopravě i ve výrobě

Projekty a zájmy:
- Tvorba moderních webových komponent a UI prototypů.
- Zájmy: turistika, programování, webový vývoj, UI/UX, nové technologie, open-source.
`;


const CoverLetterGenerator: React.FC = () => {
    const [company, setCompany] = useState('');
    const [position, setPosition] = useState('');
    const [generatedLetter, setGeneratedLetter] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [isCopied, setIsCopied] = useState(false);

    const [suggestions, setSuggestions] = useState<string[]>([]);
    const [isSearching, setIsSearching] = useState(false);
    const searchContainerRef = useRef<HTMLDivElement>(null);

    // Debounced search for company suggestions
    useEffect(() => {
        if (company.trim().length < 2) {
            setSuggestions([]);
            return;
        }

        const delayDebounceFn = setTimeout(async () => {
            setIsSearching(true);
            try {
                const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
                const prompt = `Using Google Search, find up to 5 official company names that closely match the search term "${company}". Return the results as a JSON array of strings. For example: ["Google LLC", "Google Cloud Platform"]. If there are no good matches, return an empty array []. Only output the JSON array and nothing else.`;
                
                const response = await ai.models.generateContent({
                    model: "gemini-2.5-flash",
                    contents: prompt,
                    config: {
                        tools: [{googleSearch: {}}],
                    },
                });

                let parsedSuggestions: string[] = [];
                try {
                    // Clean the response text to get a valid JSON array
                    const jsonString = response.text.match(/\[.*\]/s)?.[0] || '[]';
                    parsedSuggestions = JSON.parse(jsonString);
                } catch (parseError) {
                    console.error("Failed to parse suggestions:", parseError);
                    parsedSuggestions = [];
                }
                setSuggestions(parsedSuggestions);

            } catch (e) {
                console.error("Error fetching company suggestions:", e);
                setSuggestions([]);
            } finally {
                setIsSearching(false);
            }
        }, 500); // 500ms delay

        return () => clearTimeout(delayDebounceFn);
    }, [company]);
    
    // Handle clicks outside of the suggestion box
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
                setSuggestions([]);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);


    const handleGenerate = async () => {
        if (!company || !position) {
            setError('Prosím, vyplňte název společnosti i pozice.');
            return;
        }

        setIsLoading(true);
        setError(null);
        setGeneratedLetter('');
        setIsCopied(false);

        const today = new Date();
        const formattedDate = today.toLocaleDateString('cs-CZ', { day: 'numeric', month: 'long', year: 'numeric' });


        const prompt = `
            Jsi zkušený HR specialista a kariérní poradce. Tvým úkolem je napsat profesionální a vysoce cílený motivační dopis v češtině.

            PŘÍPRAVNÝ KROK (POUŽIJ GOOGLE SEARCH):
            1.  Nejprve použij Google Search k nalezení nejaktuálnějších a nejpřesnějších informací o společnosti s názvem "${company}".
            2.  Zjisti její PŘESNÝ oficiální název a její AKTUÁLNÍ adresu sídla nebo hlavní pobočky v České republice. Tyto informace jsou kriticky důležité.

            KONTEXT PRO DOPIS:
            - Dnešní datum je: ${formattedDate}. Toto datum použij v dopise.
            - Uchazeč (František Kalášek) se hlásí do společnosti "${company}" na pozici "${position}".
            - Zde je jeho kompletní životopis:
            ---
            ${cvData}
            ---

            ÚKOL K VYGENEROVÁNÍ DOPISU:
            1.  **Analyzuj zadanou pozici:** "${position}". Pečlivě zvaž, jaké klíčové dovednosti, zkušenosti a vlastnosti jsou pro tuto roli nejdůležitější.
            2.  Na základě této analýzy a poskytnutého životopisu vytvoř vysoce cílený motivační dopis.
            3.  **Postav argumentaci dopisu** tak, aby strategicky propojovala konkrétní body z životopisu Františka Kaláška s požadavky dané pozice. Ukaž, proč je právě on skvělým kandidátem.
                -   **Příklad pro IT pozici (např. 'Junior Developer'):** Pokud je pozice z IT, zaměř se na jeho technické dovednosti (HTML, CSS, JavaScript, Python, Git), portfolio a GitHub. Zkušenosti z dopravy a výroby prezentuj jako důkaz spolehlivosti, pečlivosti a schopnosti učit se a dodržovat postupy – což jsou klíčové měkké dovednosti i pro vývojáře.
                -   **Příklad pro logistickou/výrobní pozici (např. 'Dispečer', 'Mistr výroby'):** Pokud je pozice z logistiky nebo výroby, zdůrazni jeho dlouholetou praxi, nulovou nehodovost, znalost obsluhy strojů a BOZP. Jeho IT dovednosti prezentuj jako významný bonus a známku moderního myšlení a schopnosti rychle se adaptovat na nové technologie a firemní systémy.
            4.  V záhlaví dopisu uveď PŘESNÝ název a AKTUÁLNÍ adresu společnosti, které jsi zjistil pomocí Google Search.
            5.  Explicitně zmiň jeho aktivní zájem o IT a programování jako důkaz proaktivity a touhy se učit, a vysvětli, proč je tato vlastnost cenná právě pro pozici "${position}".
            6.  Dopis musí být formální, ale osobní. Závěr by měl být sebevědomý a vyjadřovat touhu po osobním setkání.
            7.  Dopis musí mít vhodnou strukturu (záhlaví s adresami, datum, oslovení, úvod, stať, závěr, pozdrav).

            FORMÁT VÝSTUPU:
            Vrať POUZE a VÝHRADNĚ text samotného dopisu bez jakýchkoli dalších komentářů, nadpisů nebo formátování.
        `;
        
        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: prompt,
                 config: {
                    tools: [{googleSearch: {}}],
                },
            });
            setGeneratedLetter(response.text.trim());
        } catch (e) {
            console.error(e);
            setError('Došlo k chybě při komunikaci s AI. Zkuste to prosím znovu později.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(generatedLetter);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
    };
    
    const handleSuggestionClick = (suggestion: string) => {
        setCompany(suggestion);
        setSuggestions([]);
    };


    return (
        <div className="text-left max-h-[80vh] flex flex-col">
            <h2 className="text-2xl font-medium mb-4 text-center text-[#dd8448]">Generátor motivačního dopisu</h2>
            <p className="text-center text-gray-400 mb-6 text-sm">Zadejte název společnosti a pozici, na kterou se hlásíte. AI využije data z tohoto CV a vytvoří vám dopis na míru.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="relative" ref={searchContainerRef}>
                    <input
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Název společnosti"
                        className="w-full bg-[#2a2a2a] border border-[#dd8448]/50 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#dd8448]"
                    />
                    {isSearching && (
                         <div className="absolute right-3 top-1/2 -translate-y-1/2">
                            <svg className="animate-spin h-4 w-4 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                        </div>
                    )}
                    {suggestions.length > 0 && (
                        <ul className="absolute w-full bg-[#2a2a2a] border border-[#dd8448]/50 rounded-lg mt-1 z-10 overflow-hidden shadow-lg">
                            {suggestions.map((s, index) => (
                                <li 
                                    key={index}
                                    onClick={() => handleSuggestionClick(s)}
                                    className="px-4 py-2 text-white hover:bg-[#dd8448]/20 cursor-pointer text-sm"
                                >
                                    {s}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
                <input
                    type="text"
                    value={position}
                    onChange={(e) => setPosition(e.target.value)}
                    placeholder="Název pozice"
                    className="w-full bg-[#2a2a2a] border border-[#dd8448]/50 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#dd8448]"
                />
            </div>
             <button
                onClick={handleGenerate}
                disabled={isLoading}
                className="w-full bg-[#dd8448] text-black font-bold py-2 px-4 rounded-lg hover:bg-opacity-80 transition-all duration-300 disabled:bg-gray-600 disabled:cursor-not-allowed flex items-center justify-center"
            >
                {isLoading ? (
                     <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                ) : 'Vygenerovat dopis'}
            </button>
            {error && <p className="text-red-400 mt-4 text-center">{error}</p>}

            {generatedLetter && (
                <div className="mt-6 flex-grow flex flex-col">
                    <div className="flex justify-between items-center mb-2">
                        <h3 className="text-lg font-semibold text-gray-200">Vygenerovaný dopis:</h3>
                        <button
                            onClick={handleCopy}
                            className="bg-[#2a2a2a] text-[#dd8448] text-xs font-bold py-1 px-3 rounded-md hover:bg-opacity-80 transition-all duration-200"
                        >
                            {isCopied ? 'Zkopírováno!' : 'Kopírovat'}
                        </button>
                    </div>
                    <textarea
                        readOnly
                        value={generatedLetter}
                        className="w-full flex-grow bg-[#1f1f1f] border border-[#dd8448]/30 rounded-lg p-4 text-gray-300 text-sm leading-relaxed focus:outline-none focus:ring-1 focus:ring-[#dd8448] min-h-[200px] scrollbar-thin scrollbar-track-white/5 scrollbar-thumb-white/20"
                    />
                </div>
            )}
        </div>
    );
};

export default CoverLetterGenerator;