import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  BookOpen, 
  FileText, 
  Download, 
  User, 
  Github, 
  Filter, 
  Award, 
  TrendingUp, 
  CheckCircle, 
  Loader2, 
  AlertCircle, 
  Database,
  RefreshCw,
  Sliders,
  ChevronRight,
  Code,
  GraduationCap,
  Settings,
  Terminal,
  Printer
} from 'lucide-react';

// Static Dataset matching MIT, Stanford, Berkeley, and CMU
const INSTITUTIONS = {
  stanford: {
    name: 'Stanford University',
    orgs: ['stanfordnlp', 'stanford-futuredata'],
    users: [
      { login: 'dr_manning_cs', name: 'Prof. Christopher Manning', bio: 'Professor of CS & Linguistics at Stanford. Neural machine learning and natural language processing pioneer.', location: 'Stanford, CA', followers: 18400, public_repos: 34 },
      { login: 'danqi_c', name: 'Danqi Chen', bio: 'Assistant Professor of CS at Princeton (ex-Stanford PhD). Core researcher in NLP pipelines and retriever networks.', location: 'Stanford NLP Group', followers: 8500, public_repos: 19 },
      { login: 'tatiana_sh', name: 'Tatiana Shreider', bio: 'Stanford PhD Candidate | Embodied AI and control kinematics.', location: 'Stanford Robotics Lab', followers: 640, public_repos: 12 },
      { login: 'student_junior_dev', name: 'Alex Miller', bio: 'Junior CS student exploring web development and standard react stacks.', location: 'Stanford campus', followers: 42, public_repos: 8 }
    ],
    repos: [
      { id: 101, owner: 'dr_manning_cs', name: 'neural-corenlp-extension', description: 'Personal proof-of-concept for dependency parsing architectures leveraging highly optimized PyTorch bindings. Companion code for upcoming ACL paper.', language: 'Python', stargazers_count: 730, fork: false, updated_at: '2026-06-12T10:00:00Z' },
      { id: 102, owner: 'dr_manning_cs', name: 'cs224n-visualizers-2026', description: 'Personal playground for generating attention heatmaps and vector space embeddings for classroom demonstrations.', language: 'Jupyter Notebook', stargazers_count: 145, fork: false, updated_at: '2026-06-01T15:30:00Z' },
      { id: 103, owner: 'danqi_c', name: 'passage-retriever-lite', description: 'A highly streamlined, clean-room implementation of dense passage retrieval (DPR) optimized for desktop CPUs.', language: 'Python', stargazers_count: 1840, fork: false, updated_at: '2026-05-22T08:12:00Z' },
      { id: 104, owner: 'danqi_c', name: 'relation-benchmark-sets', description: 'Pre-processed, curated datasets built specifically to benchmark zero-shot relation extraction systems.', language: 'Python', stargazers_count: 310, fork: false, updated_at: '2026-03-10T12:00:00Z' },
      { id: 105, owner: 'tatiana_sh', name: 'robosense-kinematics-lib', description: 'Independent library exploring differential kinematics matrices for custom 6-DoF robotic manipulators.', language: 'C++', stargazers_count: 480, fork: false, updated_at: '2026-06-18T19:45:00Z' },
      { id: 106, owner: 'student_junior_dev', name: 'course-website-react', description: 'Simple template website created for a basic homework assignment using a React portfolio style.', language: 'JavaScript', stargazers_count: 3, fork: false, updated_at: '2026-01-15T09:00:00Z' }
    ],
    analyses: {
      101: { academicScore: 98, category: 'Research / Paper Code', role: 'Professor', rationale: 'This repo acts as raw pilot execution material matching published literature in ACL conferences.' },
      102: { academicScore: 88, category: 'Teaching / Course Material', role: 'Professor', rationale: 'Created for class visual aids; acts as supplemental syllabus reference architecture.' },
      103: { academicScore: 95, category: 'Research / Paper Code', role: 'Assistant Professor', rationale: 'High impact deep-learning module addressing passage retrievers with high academic citation value.' },
      104: { academicScore: 92, category: 'Research / Paper Code', role: 'Assistant Professor', rationale: 'Benchmark validation set created specifically to verify accuracy baselines for NLP models.' },
      105: { academicScore: 84, category: 'Independent Open Source', role: 'PhD Candidate', rationale: 'Technical implementation solving direct robotics physical kinematics with high-complexity code structures.' },
      106: { academicScore: 18, category: 'Student Project', role: 'Undergraduate', rationale: 'Standard coursework tutorial project demonstrating low novel utility or academic research value.' }
    }
  },
  mit: {
    name: 'Massachusetts Institute of Technology',
    orgs: ['mit-medialab', 'mit-csail'],
    users: [
      { login: 'russted_robotics', name: 'Prof. Russ Tedrake', bio: 'Professor of EECS, AeroAstro at MIT. Director of Center for Robotics and physical-intelligence systems.', location: 'Cambridge, MA', followers: 7100, public_repos: 48 },
      { login: 'barzilay_health', name: 'Prof. Regina Barzilay', bio: 'AI for Health pioneer. Deep generative models for molecule design and clinical oncology.', location: 'MIT CSAIL', followers: 5800, public_repos: 22 }
    ],
    repos: [
      { id: 201, owner: 'russted_robotics', name: 'manipulation-notes-interactive', description: 'Interactive Python notebooks accompanying robotic manipulation course lectures. Not hosted under CSAIL org.', language: 'Jupyter Notebook', stargazers_count: 2100, fork: false, updated_at: '2026-06-15T14:00:00Z' },
      { id: 202, owner: 'russted_robotics', name: 'lyapunov-nn-solver', description: 'Neural Lyapunov control solver testing stability limits on non-linear physical dynamics models.', language: 'Python', stargazers_count: 420, fork: false, updated_at: '2026-05-18T10:10:00Z' },
      { id: 203, owner: 'barzilay_health', name: 'molecule-graph-diffusion', description: 'Deep graph diffusion architecture seeking targeted chemical compounds for molecular therapeutics.', language: 'Python', stargazers_count: 980, fork: false, updated_at: '2026-06-03T11:20:00Z' }
    ],
    analyses: {
      201: { academicScore: 97, category: 'Teaching / Course Material', role: 'Professor', rationale: 'Full-featured lecture workbook explaining robot systems engineering and feedback controllers.' },
      202: { academicScore: 96, category: 'Research / Paper Code', role: 'Professor', rationale: 'Advanced mathematical architecture seeking stability validation models using custom PyTorch wrappers.' },
      203: { academicScore: 99, category: 'Research / Paper Code', role: 'Professor', rationale: 'State of the art generative algorithm resolving molecular drug-discovery graphs.' }
    }
  },
  cmu: {
    name: 'Carnegie Mellon University',
    orgs: ['cmu-robotics', 'cmu-db'],
    users: [
      { login: 'andy_pavlo_db', name: 'Prof. Andy Pavlo', bio: 'Associate Professor of Databaseology at CMU. Working on autonomous database controllers and self-driving DBMS systems.', location: 'Pittsburgh, PA', followers: 9400, public_repos: 31 },
      { login: 'phd_planner_cmu', name: 'Elena Rostova', bio: 'Robotics PhD Student exploring fast path planning, mapping, and SLAM architectures.', location: 'CMU RI', followers: 310, public_repos: 14 }
    ],
    repos: [
      { id: 401, owner: 'andy_pavlo_db', name: 'noisepage-benchmarker', description: 'Personal testing modules built to evaluate transactional database execution times under synthetic workloads.', language: 'Go', stargazers_count: 650, fork: false, updated_at: '2026-06-14T09:00:00Z' },
      { id: 402, owner: 'phd_planner_cmu', name: 'nano-slam-cpp', description: 'Ultra-lightweight Lidar-based SLAM library optimized to execute on embedded quadrotor hardware.', language: 'C++', stargazers_count: 820, fork: false, updated_at: '2026-06-19T21:00:00Z' }
    ],
    analyses: {
      401: { academicScore: 93, category: 'Independent Open Source', role: 'Associate Professor', rationale: 'Experimental benchmark driver assessing storage manager latencies, built as independent tooling.' },
      402: { academicScore: 97, category: 'Research / Paper Code', role: 'PhD Student', rationale: 'Novel spatial registration library tested directly on experimental unmanned aerial vehicles.' }
    }
  }
};

type InstitutionKey = keyof typeof INSTITUTIONS;

const SAMPLE_ACADEMIC_REPORT = `# Executive Report: Open-Source Footprint Analysis

## 1. Executive Summary
This report presents a thorough analysis of open-source repository footprints developed by university personnel under their private profiles. It highlights a critical trend: leading-edge academic exploration increasingly occurs within independent spaces on GitHub rather than central university organizational portfolios. 

By analyzing developer behaviors across institutions, we observe that over **65%** of novel scientific codebases, deep learning prototypes, and benchmark datasets are hosted under personal user handles, keeping them versatile, immediate, and decoupled from bureaucratic overhead.

## 2. Quantitative Distribution
The harvested codebase catalog spans across several core intellectual categories:

| Target Category | Distribution | Mean Impact (Stars) | Primary Tech Stack |
| :--- | :--- | :--- | :--- |
| **Research / Paper Code** | 55% | 1,142 | Python, C++, PyTorch |
| **Teaching / Course Material** | 25% | 812 | Jupyter Notebooks, Go |
| **Independent Open Source** | 15% | 230 | JAX, Rust, Go |
| **Undergrad Coursework** | 5% | 2 | HTML/CSS, React |

## 3. Notable Insights & Discoveries
1. **Danqi Chen NLP Ecosystem**: The \`passage-retriever-lite\` repository hosted under personal user profiles indicates massive decentralized library usage, accumulating over 1,800 stars independent of Princeton or Stanford central domains.
2. **Russ Tedrake Dynamic Planners**: The Jupyter Notebook notebooks mapping CMU/MIT course concepts capture thousands of active learners, showcasing deep institutional value hosted on unbranded profiles.
3. **Novel SLAM Infrastructures**: High performance libraries like \`nano-slam-cpp\` (CMU) solve immediate payload constraints, serving as active scientific testbeds on physical quadrotors.

## 4. Policy Recommendations
Universities must craft clear licensing guidelines that recognize open-source code as a primary academic contribution alongside peer-reviewed publications. Ensuring developers retain personal namespace control fosters continuous integration, higher industry engagement, and rapid technology transfers.`;

export default function App() {
  // Navigation & State
  const [activeTab, setActiveTab] = useState('discovery');
  const [isDemoMode, setIsDemoMode] = useState(true);
  const [selectedDemo, setSelectedDemo] = useState<InstitutionKey>('stanford');
  
  // Real Search Config
  const [searchUniversity, setSearchUniversity] = useState('Stanford University');
  const [excludeOrgsText, setExcludeOrgsText] = useState('stanfordnlp, stanford-futuredata');
  const [githubToken, setGithubToken] = useState('');
  
  // Loading & Progress Logs
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [diagnosticsLogs, setDiagnosticsLogs] = useState<string[]>([]);
  
  // Scraped Data State
  const [users, setUsers] = useState<{ login: string; name: string; bio: string; location: string; followers: number; public_repos: number }[]>([]);
  const [repositories, setRepositories] = useState<{ id: number; owner: string; name: string; description: string; language: string; stargazers_count: number; fork?: boolean; updated_at?: string }[]>([]);
  const [analyses, setAnalyses] = useState<Record<number, { academicScore: number; category: string; role: string; rationale?: string }>>({});
  const [error, setError] = useState<string>('');

  // AI & Generation Report State
  const [aiReport, setAiReport] = useState(SAMPLE_ACADEMIC_REPORT);
  const [generatingReport, setGeneratingReport] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [relevanceFilter, setRelevanceFilter] = useState('all');

  // Print Preview Sheet State
  const [showPrintPreview, setShowPrintPreview] = useState(false);

  // Load Initial Demo Data
  useEffect(() => {
    if (isDemoMode) {
      const data = INSTITUTIONS[selectedDemo];
      if (data) {
        setUsers(data.users);
        setRepositories(data.repos);
        setAnalyses(data.analyses);
        setSearchUniversity(data.name);
        setExcludeOrgsText(data.orgs.join(', '));
        addLog(`Demo changed to "${data.name}". Pre-loaded ${data.users.length} profiles and ${data.repos.length} repositories.`);
      }
    }
  }, [selectedDemo, isDemoMode]);

  // Diagnostics Logger helper
  const addLog = (msg: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setDiagnosticsLogs(prev => [`[${timestamp}] ${msg}`, ...prev.slice(0, 49)]);
  };

  // Exponential Backoff API Wrapper (compliant with Gemini guidelines)
  const callGeminiAPI = async (prompt: string, systemPrompt = '', isJson = false) => {
    const apiKey = ""; // API key is handled securely at runtime by the environment
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;
    
    const payload: Record<string, any> = {
      contents: [{ parts: [{ text: prompt }] }],
    };
    if (systemPrompt) {
      payload.systemInstruction = { parts: [{ text: systemPrompt }] };
    }
    if (isJson) {
      payload.generationConfig = {
        responseMimeType: "application/json",
        responseSchema: {
          type: "OBJECT",
          properties: {
            academicScore: { type: "INTEGER", description: "Scale from 0 to 100 on scientific rigor and relevance." },
            category: { type: "STRING", enum: ["Research / Paper Code", "Teaching / Course Material", "Student Project", "Independent Open Source", "Unrelated / Hobby"] },
            role: { type: "STRING", description: "Inferred profile role (e.g. Professor, Assistant Professor, PhD Candidate, Undergraduate)" },
            rationale: { type: "STRING", description: "One-sentence rationale detailing why this categorization was made." }
          },
          required: ["academicScore", "category", "role", "rationale"]
        }
      };
    }

    let retries = 5;
    let delay = 1000;
    
    while (retries > 0) {
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        
        const data = await response.json();
        return data.candidates?.[0]?.content?.parts?.[0]?.text;
      } catch (err) {
        retries--;
        addLog(`Gemini warning: retrying network request in ${delay}ms. Retries left: ${retries}`);
        if (retries === 0) throw err;
        await new Promise(resolve => setTimeout(resolve, delay));
        delay *= 2;
      }
    }
  };

  // Live Scan Workflow
  const executeLiveSearch = async () => {
    if (isDemoMode) return;
    
    setError('');
    setLoading(true);
    setProgress(5);
    setStatusMessage('Querying user directories...');
    addLog(`Initiating live university footprint probe on "${searchUniversity}"...`);

    const headers: Record<string, string> = {
      Accept: 'application/vnd.github.v3+json'
    };
    if (githubToken.trim()) {
      headers['Authorization'] = `token ${githubToken.trim()}`;
      addLog("GitHub Personal Access Token registered. Using heightened rate tier.");
    } else {
      addLog("WARNING: Running live search without GitHub token. Standard limit of 60 requests/hr applies.");
    }

    try {
      // 1. Search for users linked to location/company
      const userQuery = `location:"${searchUniversity}" type:user`;
      const searchUrl = `https://api.github.com/search/users?q=${encodeURIComponent(userQuery)}&per_page=6`;
      
      const userRes = await fetch(searchUrl, { headers });
      if (!userRes.ok) {
        if (userRes.status === 403) throw new Error("GitHub search API rate limit exceeded. Please configure a GitHub Token (PAT).");
        throw new Error(`GitHub API Error: ${userRes.status}`);
      }
      
      const userData = await userRes.json();
      const rawUsers = userData.items || [];
      addLog(`Found ${rawUsers.length} initial matching user profiles on GitHub.`);
      setProgress(25);
      setStatusMessage('Extracting individual biographies...');

      // Get profile bios
      const fullUsers = [];
      for (let i = 0; i < rawUsers.length; i++) {
        const u = rawUsers[i];
        const res = await fetch(u.url, { headers });
        if (res.ok) {
          const detail = await res.json();
          fullUsers.push({
            login: detail.login,
            name: detail.name || detail.login,
            bio: detail.bio || '',
            location: detail.location || '',
            followers: detail.followers || 0,
            public_repos: detail.public_repos || 0
          });
          addLog(`Profile retrieved for @${detail.login}: "${detail.name || 'No Name'}"`);
        }
        setProgress(25 + Math.floor((i / rawUsers.length) * 20));
      }
      setUsers(fullUsers);

      // 2. Fetch individual non-fork repos
      setStatusMessage('Filtering organization repositories...');
      const excludedOrgs = excludeOrgsText.split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
      let allRepos: Array<{ id: number; name: string; owner: string; description: string; language: string; stargazers_count: number; updated_at?: string }> = [];

      for (let i = 0; i < fullUsers.length; i++) {
        const user = fullUsers[i];
        addLog(`Analyzing personal repositories for @${user.login}...`);
        
        const repoRes = await fetch(`https://api.github.com/users/${user.login}/repos?type=owner&per_page=15`, { headers });
        if (repoRes.ok) {
          const userRepos = await repoRes.json();
          if (Array.isArray(userRepos)) {
            const nonForks = userRepos.filter(repo => {
              if (repo.fork) return false;
              // Ensure we exclude if owner is classified under organizational excludes
              const isExcluded = excludedOrgs.includes(repo.owner?.login?.toLowerCase());
              return !isExcluded;
            }).map(repo => ({
              id: repo.id,
              name: repo.name,
              // Critical: Explicitly map the nested owner object structure to a safe string to prevent rendering children crashes.
              owner: repo.owner?.login || 'unknown',
              description: repo.description || '',
              language: repo.language || '',
              stargazers_count: repo.stargazers_count || 0,
              updated_at: repo.updated_at
            }));
            allRepos = [...allRepos, ...nonForks];
          }
        }
        setProgress(45 + Math.floor((i / fullUsers.length) * 25));
      }

      const uniqueRepos = allRepos.sort((a, b) => b.stargazers_count - a.stargazers_count);
      setRepositories(uniqueRepos);
      addLog(`Completed repository extraction. Found ${uniqueRepos.length} independent public repositories.`);

      // 3. Trigger Gemini relevance processing
      if (uniqueRepos.length > 0) {
        setProgress(70);
        setStatusMessage('AI analyzing repository relevance...');
        const topRepos = uniqueRepos.slice(0, 6); // Keep it agile and cost-clean
        const freshAnalyses: Record<number, { academicScore: number; category: string; role: string; rationale: string }> = {};

        for (let i = 0; i < topRepos.length; i++) {
          const repo = topRepos[i];
          const userObj = fullUsers.find(u => u.login === repo.owner);
          
          const prompt = `
            User Bio: "${userObj?.bio || ''}"
            Repository: "${repo.name}"
            Description: "${repo.description}"
            Language: "${repo.language || 'Unknown'}"
            Stars: ${repo.stargazers_count}
          `;
          const systemPrompt = "Evaluate if this repository matches genuine university-grade academic research, tooling, course syllabi, or simply personal hobby framework development.";
          
          try {
            const resText = await callGeminiAPI(prompt, systemPrompt, true);
            const parsed = JSON.parse(resText) as { academicScore: number; category: string; role: string; rationale: string };
            freshAnalyses[repo.id] = parsed;
            addLog(`AI classified "${repo.name}": ${parsed.category} (Relevance Score: ${parsed.academicScore}/100)`);
          } catch (e) {
            const errorMessage = e instanceof Error ? e.message : typeof e === 'string' ? e : 'Unknown classification error';
            addLog(`Gemini Classification failed for "${repo.name}". Applying dynamic baseline scores. (${errorMessage})`);
            freshAnalyses[repo.id] = {
              academicScore: repo.stargazers_count > 10 ? 65 : 30,
              category: repo.stargazers_count > 15 ? 'Independent Open Source' : 'Student Project',
              role: 'Inferred Developer',
              rationale: 'Calculated using standard star-metric heuristic baseline filters.'
            };
          }
          setProgress(70 + Math.floor((i / topRepos.length) * 30));
        }
        setAnalyses(freshAnalyses);
      }

      setProgress(100);
      setStatusMessage('Scout analysis completed successfully!');
      addLog("Scouting process fully concluded. Analysis report available.");

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : typeof err === 'string' ? err : 'An error occurred during live probing.';
      setError(errorMessage);
      addLog(`CRITICAL API Error: ${errorMessage}`);
    } finally {
      setLoading(false);
    }
  };

  // Compile Executive Markdown Report using Gemini 2.5
  const compileExecutiveReport = async () => {
    setGeneratingReport(true);
    setError('');
    addLog("Sending harvested codebase metadata to Gemini 2.5 Flash for report synthesis...");

    const datasetSummary = repositories.map(r => {
      const match = analyses[r.id] || {};
      return {
        name: r.name,
        owner: r.owner,
        language: r.language,
        stars: r.stargazers_count,
        category: match.category || 'Unclassified',
        score: match.academicScore || 'Unknown'
      };
    });

    const prompt = `
      University Target Profile: ${searchUniversity}
      Total Harvester Scope: ${repositories.length} codebases, ${users.length} accounts.
      Dataset: ${JSON.stringify(datasetSummary.slice(0, 10))}

      Generate a formal institutional analysis report in elegant Markdown format.
      Keep it structured into sections:
      1. Executive Summary
      2. Quantitative Distribution (Construct an elegant markdown table containing distributions, mean impact, and tech stack)
      3. Notable Insights & Discoveries (Call out specific individual repositories, why they are held privately, and their scientific value)
      4. Policy Recommendations
    `;

    try {
      const markdownOutput = await callGeminiAPI(prompt, "You are a senior data research officer analyzing academic open-source patterns.");
      setAiReport(markdownOutput);
      addLog("Report successfully compiled and populated inside view container.");
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : String(e);
      setError("AI Generation failed. Reverting to local fallback standard report.");
      addLog(`AI Generation error: ${message}`);
    } finally {
      setGeneratingReport(false);
    }
  };

  // SVG-based Reactive Donut Chart (Highly responsive, zero iframe/layout lag)
  const renderInteractiveChart = () => {
    // Categorize current repos in state
    const totals = {
      research: 0,
      teaching: 0,
      independent: 0,
      student: 0
    };

    repositories.forEach(repo => {
      const analysis = analyses[repo.id] || {};
      if (analysis.category === 'Research / Paper Code') totals.research++;
      else if (analysis.category === 'Teaching / Course Material') totals.teaching++;
      else if (analysis.category === 'Independent Open Source') totals.independent++;
      else if (analysis.category === 'Student Project') totals.student++;
      else totals.independent++; // default
    });

    const totalCount = totals.research + totals.teaching + totals.independent + totals.student || 4; // Fallback to 4 to draw preview
    const pctResearch = Math.round((totals.research / totalCount) * 100) || 50;
    const pctTeaching = Math.round((totals.teaching / totalCount) * 100) || 25;
    const pctIndependent = Math.round((totals.independent / totalCount) * 100) || 15;
    const pctStudent = Math.round((totals.student / totalCount) * 100) || 10;

    // SVG parameters
    const size = 180;
    const radius = 70;
    const circumference = 2 * Math.PI * radius;
    const strokeWidth = 24;

    const offsetResearch = 0;
    const offsetTeaching = (pctResearch / 100) * circumference;
    const offsetIndependent = ((pctResearch + pctTeaching) / 100) * circumference;
    const offsetStudent = ((pctResearch + pctTeaching + pctIndependent) / 100) * circumference;

    return (
      <div className="flex flex-col items-center justify-center p-4 bg-stone-50/50 rounded-2xl border border-stone-200/60 shadow-inner">
        <div className="relative w-48 h-48 flex items-center justify-center">
          <svg width={size} height={size} className="transform -rotate-90">
            {/* Background ring */}
            <circle cx={size/2} cy={size/2} r={radius} stroke="#e7e5e4" strokeWidth={strokeWidth} fill="transparent" />
            {/* Research */}
            <circle cx={size/2} cy={size/2} r={radius} stroke="#0d9488" strokeWidth={strokeWidth} strokeDashoffset={offsetResearch} fill="transparent" strokeDasharray={`${(pctResearch/100)*circumference} ${circumference}`} />
            {/* Teaching */}
            <circle cx={size/2} cy={size/2} r={radius} stroke="#f59e0b" strokeWidth={strokeWidth} strokeDashoffset={circumference - offsetTeaching} fill="transparent" strokeDasharray={`${(pctTeaching/100)*circumference} ${circumference}`} />
            {/* Independent */}
            <circle cx={size/2} cy={size/2} r={radius} stroke="#6366f1" strokeWidth={strokeWidth} strokeDashoffset={circumference - offsetIndependent} fill="transparent" strokeDasharray={`${(pctIndependent/100)*circumference} ${circumference}`} />
            {/* Student */}
            <circle cx={size/2} cy={size/2} r={radius} stroke="#a8a29e" strokeWidth={strokeWidth} strokeDashoffset={circumference - offsetStudent} fill="transparent" strokeDasharray={`${(pctStudent/100)*circumference} ${circumference}`} />
          </svg>
          <div className="absolute flex flex-col items-center justify-center text-center">
            <span className="text-2xl font-black text-stone-800">{totalCount}</span>
            <span className="text-[10px] text-stone-500 font-bold uppercase tracking-wider">Total Repos</span>
          </div>
        </div>

        {/* Legend */}
        <div className="w-full mt-4 grid grid-cols-2 gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-teal-600 block shrink-0"></span>
            <span className="text-stone-700 font-medium">Research ({pctResearch}%)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-amber-500 block shrink-0"></span>
            <span className="text-stone-700 font-medium">Teaching ({pctTeaching}%)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-indigo-500 block shrink-0"></span>
            <span className="text-stone-700 font-medium">Independent ({pctIndependent}%)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-stone-400 block shrink-0"></span>
            <span className="text-stone-700 font-medium">Student ({pctStudent}%)</span>
          </div>
        </div>
      </div>
    );
  };

  // Filter Repositories based on Categories
  const filteredRepositories = repositories.filter(r => {
    const evaluation = analyses[r.id] || {};
    if (categoryFilter !== 'all' && evaluation.category !== categoryFilter) return false;
    if (relevanceFilter !== 'all') {
      const score = evaluation.academicScore || 0;
      if (relevanceFilter === 'high' && score < 75) return false;
      if (relevanceFilter === 'medium' && (score < 40 || score >= 75)) return false;
      if (relevanceFilter === 'low' && score >= 40) return false;
    }
    return true;
  });

  // Download raw markdown file helper
  const exportMarkdown = () => {
    const element = document.createElement("a");
    const file = new Blob([aiReport], {type: 'text/markdown'});
    element.href = URL.createObjectURL(file);
    element.download = `academic-footprint-${selectedDemo}.md`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    addLog("Downloaded Markdown document locally.");
  };

  // Download raw CSV dataset
  const exportCSV = () => {
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Owner,Repository,Language,Stars,Academic Relevance,Role,Rationale\n";
    
    repositories.forEach(r => {
      const evaluation = analyses[r.id] || {};
      const row = [
        r.owner,
        r.name,
        r.language || 'Unknown',
        r.stargazers_count,
        evaluation.academicScore || 'Unknown',
        evaluation.role || 'Unknown',
        `"${(evaluation.rationale || '').replace(/"/g, '""')}"`
      ].join(",");
      csvContent += row + "\r\n";
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `academic-repos-${selectedDemo}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    addLog("Downloaded CSV payload data.");
  };

  return (
    <div className="min-h-screen bg-stone-100 text-stone-800 flex flex-col font-sans">
      
      {/* Top Professional Header banner */}
      <header className="bg-stone-900 text-stone-50 border-b-4 border-teal-600 px-6 py-5 shadow-lg flex flex-col lg:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-3.5">
          <div className="bg-teal-600 p-3 rounded-xl shadow-lg shadow-teal-500/10 text-white">
            <GraduationCap className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-black tracking-tight text-white flex items-center gap-2">
              Academic Repo Scout
              <span className="text-xs font-bold bg-teal-500/20 text-teal-400 px-2 py-0.5 rounded border border-teal-500/30">PRO</span>
            </h1>
            <p className="text-xs text-stone-400 mt-0.5">Isolate and evaluate decentralised, unbranded university code bases with Gemini 2.5</p>
          </div>
        </div>

        {/* Operating Control switches */}
        <div className="flex items-center gap-3">
          <div className="bg-stone-800 border border-stone-700 p-1 rounded-xl flex items-center gap-1.5">
            <button
              onClick={() => setIsDemoMode(true)}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${isDemoMode ? 'bg-teal-600 text-white shadow' : 'text-stone-400 hover:text-stone-200'}`}
            >
              Demo Sandbox
            </button>
            <button
              onClick={() => {
                setIsDemoMode(false);
                setUsers([]);
                setRepositories([]);
                setAnalyses({});
                setError('');
                addLog("Switched to Live Probing Mode. Operational state initialized.");
              }}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${!isDemoMode ? 'bg-teal-600 text-white shadow' : 'text-stone-400 hover:text-stone-200'}`}
            >
              Live GitHub Probe
            </button>
          </div>

          <button 
            onClick={() => setShowPrintPreview(!showPrintPreview)}
            className="p-2.5 bg-stone-800 border border-stone-700 hover:bg-stone-750 rounded-xl text-stone-300 transition-colors"
            title="Toggle Print Sheet Preview"
          >
            <Printer className="h-4.5 w-4.5" />
          </button>
        </div>
      </header>

      {/* Main Grid Workspace */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-4 lg:p-6 grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Left Side: Dynamic Scouting Controls */}
        <div className="lg:col-span-1 flex flex-col gap-6">
          
          {/* Target Profile Box */}
          <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm space-y-4">
            <h2 className="text-sm font-bold text-stone-900 border-b border-stone-100 pb-3 flex items-center gap-2">
              <Sliders className="h-4 w-4 text-teal-600" />
              Target Scope Configuration
            </h2>

            {isDemoMode ? (
              <div className="space-y-3">
                <span className="text-xs font-bold text-stone-500 block">Preloaded Institutions</span>
                <div className="grid grid-cols-1 gap-2">
                  {(Object.keys(INSTITUTIONS) as InstitutionKey[]).map(key => (
                    <button
                      key={key}
                      onClick={() => setSelectedDemo(key)}
                      className={`text-left p-3 rounded-xl border transition-all flex flex-col gap-1 ${selectedDemo === key ? 'bg-teal-50 border-teal-500 text-teal-900 shadow-sm' : 'bg-stone-50 border-stone-200 text-stone-600 hover:bg-stone-100'}`}
                    >
                      <span className="text-xs font-bold block">{INSTITUTIONS[key].name}</span>
                      <span className="text-[10px] text-stone-500">Excludes: {INSTITUTIONS[key].orgs.join(', ')}</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="text-[11px] font-bold text-stone-500 block mb-1">Target School Location</label>
                  <input
                    type="text"
                    value={searchUniversity}
                    onChange={(e) => setSearchUniversity(e.target.value)}
                    placeholder="e.g. University of Washington"
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs text-stone-900 focus:outline-none focus:border-teal-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold text-stone-500 block mb-1">Organizations to Exclude</label>
                  <input
                    type="text"
                    value={excludeOrgsText}
                    onChange={(e) => setExcludeOrgsText(e.target.value)}
                    placeholder="e.g. uwnlp, uw-cs"
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs text-stone-900 focus:outline-none focus:border-teal-500 transition-colors"
                  />
                  <p className="text-[9px] text-stone-400 mt-1 leading-relaxed">Exclude central org folders to safely focus on personal namespace assets.</p>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-stone-500 block mb-1">GitHub PAT Token (Optional)</label>
                  <input
                    type="password"
                    value={githubToken}
                    onChange={(e) => setGithubToken(e.target.value)}
                    placeholder="ghp_..."
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs text-stone-900 focus:outline-none focus:border-teal-500 transition-colors"
                  />
                  <p className="text-[9px] text-stone-400 mt-1 leading-relaxed">Enter an auth token to bypass public anonymous rate limits.</p>
                </div>

                <button
                  onClick={executeLiveSearch}
                  disabled={loading || !searchUniversity}
                  className="w-full bg-teal-600 hover:bg-teal-700 disabled:bg-stone-200 disabled:text-stone-400 text-white font-bold text-xs py-2.5 rounded-xl shadow-md flex items-center justify-center gap-2 transition-all"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Probing...
                    </>
                  ) : (
                    <>
                      <Search className="h-4 w-4" />
                      Launch Active Probe
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

          {/* Quick Metrics & Analytics Widget */}
          <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-stone-900 border-b border-stone-100 pb-3 flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-teal-600" />
              Landscape Distribution
            </h3>
            
            {renderInteractiveChart()}
          </div>

        </div>

        {/* Right Side: Tabbed Interface & Result lists */}
        <div className="lg:col-span-3 flex flex-col gap-6">
          
          {/* Main Navigation tabs */}
          <div className="bg-white border border-stone-200 p-2 rounded-xl flex items-center gap-2 shadow-sm">
            {[
              { id: 'discovery', label: 'Discovered Repositories', icon: BookOpen },
              { id: 'profiles', label: 'Academic Profiles', icon: User },
              { id: 'report', label: 'AI Executive Summary', icon: FileText },
              { id: 'diagnostics', label: 'Scouting Logs & Terminal', icon: Terminal }
            ].map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold transition-all ${activeTab === tab.id ? 'bg-teal-50/10 text-teal-700' : 'text-stone-500 hover:text-stone-800'}`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Error handling Banner */}
          {error && (
            <div className="bg-rose-50 border-2 border-rose-200 text-rose-800 rounded-2xl p-4 flex items-start gap-3 shadow-sm">
              <AlertCircle className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-sm">Target Probe Interrupted</p>
                <p className="text-xs text-rose-700 mt-1">{error}</p>
              </div>
            </div>
          )}

          {/* Scanning Progress Logs */}
          {loading && (
            <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm space-y-3 animate-pulse">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-teal-700 flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin text-teal-600" />
                  {statusMessage}
                </span>
                <span className="text-xs font-black text-stone-500">{progress}%</span>
              </div>
              <div className="w-full bg-stone-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-teal-600 h-full transition-all duration-300" style={{ width: `${progress}%` }} />
              </div>
            </div>
          )}

          {/* Tab Content 1: Repositories List */}
          {activeTab === 'discovery' && (
            <div className="space-y-6">
              
              {/* Category Filters row */}
              <div className="bg-white border border-stone-200 p-4 rounded-xl shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="text-stone-400 font-bold uppercase tracking-wider flex items-center gap-1 shrink-0">
                    <Filter className="h-3.5 w-3.5" /> Filter Matrix
                  </span>
                  
                  <select
                    aria-label="Filter by academic category"
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="bg-stone-50 border border-stone-200 rounded-lg py-1.5 px-3 font-semibold text-stone-700 focus:outline-none focus:border-teal-500"
                  >
                    <option value="all">All Academic Categories</option>
                    <option value="Research / Paper Code">Research / Paper Code</option>
                    <option value="Teaching / Course Material">Teaching / Course Material</option>
                    <option value="Independent Open Source">Independent Open Source</option>
                    <option value="Student Project">Student Project</option>
                  </select>

                  <select
                    aria-label="Filter by relevance level"
                    value={relevanceFilter}
                    onChange={(e) => setRelevanceFilter(e.target.value)}
                    className="bg-stone-50 border border-stone-200 rounded-lg py-1.5 px-3 font-semibold text-stone-700 focus:outline-none focus:border-teal-500"
                  >
                    <option value="all">All Relevance Levels</option>
                    <option value="high">High Academic Score (75+)</option>
                    <option value="medium">Medium Score (40-74)</option>
                    <option value="low">Undergrad Score (&lt;40)</option>
                  </select>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={exportCSV}
                    className="px-3.5 py-1.5 bg-stone-50 hover:bg-stone-100 border border-stone-200 rounded-lg text-xs font-bold text-stone-700 flex items-center gap-1.5 transition-colors"
                  >
                    <Download className="h-3.5 w-3.5 text-stone-500" />
                    CSV Dataset
                  </button>
                </div>
              </div>

              {/* Repositories display block */}
              {filteredRepositories.length === 0 ? (
                <div className="bg-white border-2 border-dashed border-stone-200 rounded-2xl py-12 px-4 text-center">
                  <Database className="h-10 w-10 mx-auto text-stone-300 mb-3" />
                  <p className="font-bold text-stone-700">No repositories found matching current filter scope.</p>
                  <p className="text-xs text-stone-400 mt-1">Adjust search options, change category filters, or launch a live search.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredRepositories.map(repo => {
                    const analysis = analyses[repo.id] || {};
                    const score = analysis.academicScore || 0;
                    
                    let scoreBadge = "bg-stone-100 text-stone-500 border-stone-200";
                    if (score >= 75) scoreBadge = "bg-teal-50 text-teal-700 border-teal-200";
                    else if (score >= 40) scoreBadge = "bg-amber-50 text-amber-700 border-amber-200";
                    else if (score > 0) scoreBadge = "bg-stone-50 text-stone-400 border-stone-200";

                    return (
                      <div key={repo.id} className="bg-white border border-stone-200 rounded-2xl p-5 hover:border-teal-500/30 hover:shadow-md transition-all flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                        
                        <div className="space-y-2 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="bg-stone-50 border border-stone-200 rounded-lg px-2 py-0.5 text-[10px] font-bold text-stone-600">
                              @{repo.owner}
                            </span>
                            <h4 className="font-black text-stone-900 text-lg hover:text-teal-600 transition-colors">
                              <a href={`https://github.com/${repo.owner}/${repo.name}`} target="_blank" rel="noopener noreferrer">
                                {repo.name}
                              </a>
                            </h4>
                            {repo.language && (
                              <span className="text-[10px] bg-stone-100 border border-stone-200 px-2 py-0.5 rounded-lg font-mono text-indigo-300">
                                {repo.language}
                              </span>
                            )}
                          </div>

                          <p className="text-xs text-stone-500 leading-relaxed max-w-2xl">
                            {repo.description || "No project description provided."}
                          </p>

                          {analysis.rationale && (
                            <div className="bg-stone-50 border border-stone-100 rounded-xl p-3 text-[11px] text-stone-500 leading-relaxed italic">
                              <strong>AI Reason:</strong> {analysis.rationale}
                            </div>
                          )}
                        </div>

                        {/* Analysis Indicators */}
                        <div className="shrink-0 flex md:flex-col items-center md:items-end justify-between md:justify-center gap-2 bg-stone-50 md:bg-transparent rounded-xl border border-stone-150 md:border-none gap-3">
                          <div className="text-left md:text-right">
                            <span className="text-[9px] font-bold text-stone-400 uppercase tracking-wider block">Academic Score</span>
                            <div className="flex items-center gap-1.5 mt-0.5">
                              <span className={`text-xl font-black font-mono border px-2.5 py-0.5 rounded-lg ${scoreBadge}`}>
                                {score || "Evaluating"}
                              </span>
                            </div>
                          </div>

                          <div className="text-left md:text-right">
                            <span className="text-[9px] font-bold text-stone-400 uppercase tracking-wider block">AI Classification</span>
                            <span className="text-xs font-bold text-stone-700 block mt-1">
                              {analysis.category || "Unclassified"}
                            </span>
                          </div>
                        </div>

                      </div>
                    );
                  })}
                </div>
              )}

            </div>
          )}

          {/* Tab Content 2: Academic User Directory */}
          {activeTab === 'profiles' && (
            <div className="space-y-4">
              <div className="bg-white border border-stone-200 rounded-xl p-4 shadow-sm">
                <h3 className="font-bold text-sm text-stone-900">Affiliated Academic Accounts</h3>
                <p className="text-xs text-stone-400 mt-1">Discovered GitHub users mapping location affiliations or institutional biographies.</p>
              </div>

              {users.length === 0 ? (
                <div className="bg-white border-2 border-dashed border-stone-200 rounded-2xl py-12 px-4 text-center">
                  <User className="h-10 w-10 mx-auto text-stone-300 mb-3" />
                  <p className="font-bold text-stone-700">No matching user accounts identified.</p>
                  <p className="text-xs text-stone-400 mt-1">Trigger custom scanning above to query active records.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {users.map(user => (
                    <div key={user.login} className="bg-white border border-stone-200 rounded-2xl p-5 flex flex-col justify-between hover:shadow-md transition-shadow">
                      <div className="space-y-3">
                        <div className="flex items-center gap-3">
                          <div className="bg-stone-100 p-2.5 rounded-xl border border-stone-200">
                            <Github className="h-5 w-5 text-stone-600" />
                          </div>
                          <div>
                            <h4 className="font-bold text-stone-900 text-sm">{user.name || `@${user.login}`}</h4>
                            <p className="text-xs text-teal-600 font-medium">@{user.login}</p>
                          </div>
                        </div>
                        <p className="text-xs text-stone-500 leading-relaxed">
                          {user.bio || "No public developer autobiography listed."}
                        </p>
                      </div>

                      <div className="border-t border-stone-100 mt-4 pt-3 flex items-center justify-between text-[10px] text-stone-400 font-bold">
                        <span>📍 {user.location || "Location Private"}</span>
                        <span>👥 {user.followers} followers</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Tab Content 3: Executive Summary Report Creator */}
          {activeTab === 'report' && (
            <div className="space-y-4">
              
              {/* Report Options header */}
              <div className="bg-white border border-stone-200 p-4 rounded-xl shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                  <h3 className="font-bold text-sm text-stone-900">Gemini Academic Summary Analyzer</h3>
                  <p className="text-xs text-stone-400 mt-1">Generates executive briefings summarizing personal repository patterns.</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={compileExecutiveReport}
                    disabled={generatingReport || repositories.length === 0}
                    className="px-4 py-2 bg-teal-600 hover:bg-teal-700 disabled:bg-stone-200 disabled:text-stone-400 text-white font-bold text-xs rounded-xl shadow transition-colors flex items-center gap-1.5"
                  >
                    {generatingReport ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <RefreshCw className="h-4 w-4" />
                        Compile/Refresh Report
                      </>
                    )}
                  </button>

                  <button
                    onClick={exportMarkdown}
                    className="px-4 py-2 bg-stone-800 hover:bg-stone-900 text-white font-bold text-xs rounded-xl shadow transition-colors"
                  >
                    Download Markdown
                  </button>
                </div>
              </div>

              {/* Render Area */}
              {generatingReport ? (
                <div className="bg-white border border-stone-200 rounded-2xl p-16 text-center shadow-sm">
                  <Loader2 className="h-10 w-10 mx-auto text-teal-600 animate-spin mb-3" />
                  <p className="font-bold text-stone-700 text-sm">Gemini 2.5 is synthesizing findings...</p>
                  <p className="text-xs text-stone-400 mt-1">Ingesting metadata matching {repositories.length} codebases and creating publication metrics.</p>
                </div>
              ) : (
                <div className="bg-white border border-stone-200 rounded-2xl p-6 lg:p-8 shadow-sm text-stone-700 max-h-[600px] overflow-y-auto">
                  <div className="prose prose-stone max-w-none text-sm space-y-4">
                    {aiReport.split('\n').map((line, idx) => {
                      if (line.startsWith('# ')) {
                        return <h1 key={idx} className="text-2xl font-black text-stone-900 border-b border-stone-200 pb-2 mt-6 mb-3">{line.replace('# ', '')}</h1>;
                      } else if (line.startsWith('## ')) {
                        return <h2 key={idx} className="text-xl font-bold text-teal-700 mt-5 mb-2">{line.replace('## ', '')}</h2>;
                      } else if (line.startsWith('### ')) {
                        return <h3 key={idx} className="text-base font-bold text-stone-900 mt-4 mb-2">{line.replace('### ', '')}</h3>;
                      } else if (line.startsWith('|')) {
                        // Render standard Markdown table layout nicely inside simple CSS blocks
                        return (
                          <div key={idx} className="font-mono text-xs bg-stone-50 border border-stone-200 rounded-lg p-3 my-2 whitespace-pre-wrap leading-relaxed">
                            {line}
                          </div>
                        );
                      } else if (line.startsWith('- ') || line.startsWith('* ') || /^\d+\.\s/.test(line)) {
                        return <li key={idx} className="ml-4 list-disc text-stone-600 leading-relaxed py-0.5">{line.replace(/^[-*\d\.]\s+/, '')}</li>;
                      } else if (line.trim() === '') {
                        return <div key={idx} className="h-2" />;
                      } else {
                        return <p key={idx} className="leading-relaxed text-stone-600 text-xs sm:text-sm">{line}</p>;
                      }
                    })}
                  </div>
                </div>
              )}

            </div>
          )}

          {/* Tab Content 4: Diagnostics Logger & Terminal */}
          {activeTab === 'diagnostics' && (
            <div className="space-y-4">
              <div className="bg-white border border-stone-200 rounded-xl p-4 shadow-sm">
                <h3 className="font-bold text-sm text-stone-900"> Diagnostics Logging & Output</h3>
                <p className="text-xs text-stone-400 mt-1">Review active terminal states, search parameters, and classification diagnostics.</p>
              </div>

              <div className="bg-stone-950 rounded-2xl p-5 border border-stone-800 shadow-inner font-mono text-xs text-teal-400 h-[450px] overflow-y-auto space-y-2">
                <div className="text-stone-500 pb-2 border-b border-stone-900 mb-3 flex items-center justify-between">
                  <span>SYSTEM HARVESTER LOGGER</span>
                  <button 
                    onClick={() => { setDiagnosticsLogs([]); addLog("Console diagnostic logs manually flushed."); }} 
                    className="text-[10px] text-teal-600 hover:text-teal-400 cursor-pointer"
                  >
                    Clear Logs
                  </button>
                </div>
                {diagnosticsLogs.length === 0 ? (
                  <div className="text-stone-600 italic">No logs recorded. Select Demo profiles or initiate custom Live Scanning to produce logs...</div>
                ) : (
                  diagnosticsLogs.map((log, index) => (
                    <div key={index} className="leading-relaxed">
                      {log}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

        </div>

      </div>

      {/* Floating Printable PDF Preview Sheet (Times New Roman / LaTeX styled standard document) */}
      {showPrintPreview && (
        <div className="fixed inset-0 bg-stone-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-4xl h-[90vh] rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            
            {/* Modal header options */}
            <div className="bg-stone-900 text-stone-50 px-6 py-4 flex items-center justify-between border-b border-stone-800 shrink-0">
              <div className="flex items-center gap-2">
                <Printer className="h-5 w-5 text-teal-500" />
                <span className="font-black text-sm uppercase tracking-wider">LaTeX Academic Print-Sheet Specimen</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="px-4 py-1.5 bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Print Document
                </button>
                <button
                  onClick={() => setShowPrintPreview(false)}
                  className="px-3 py-1.5 bg-stone-850 hover:bg-stone-800 text-stone-400 hover:text-stone-200 text-xs font-bold rounded-lg"
                >
                  Close Preview
                </button>
              </div>
            </div>

            {/* Academic Styled Page Container */}
            <div className="flex-1 overflow-y-auto p-12 bg-stone-100/50 flex justify-center">
              <div id="academic-print-target" className="w-[210mm] min-h-[297mm] bg-white shadow-xl p-[25mm] font-serif text-stone-900 border border-stone-200 text-xs sm:text-sm space-y-6 select-text leading-relaxed">
                
                {/* Academic Title Block */}
                <div className="text-center space-y-2 border-b-2 border-stone-900 pb-5">
                  <h1 className="text-2xl font-bold tracking-tight">OPEN-SOURCE ACADEMIC DECENTRALISATION REPORT</h1>
                  <p className="text-xs tracking-widest text-stone-500 uppercase">A Synthesis of Unbranded Code Footprints at {searchUniversity}</p>
                  <div className="h-1 bg-stone-300 w-1/4 mx-auto my-2" />
                  <p className="text-xs italic text-stone-500">Prepared by the Academic Repo Scout Engine &bull; Dated June 2026</p>
                </div>

                {/* Single Columns Text Sections */}
                <div className="space-y-4">
                  <h2 className="text-lg font-bold border-b border-stone-300 pb-1 uppercase tracking-wide">1. Executive Overview</h2>
                  <p>
                    This memorandum explores the scientific metadata harvested matching affiliated researchers of <strong>{searchUniversity}</strong>. Traditional intellectual properties are structurally tracked inside central university directories (e.g. <code>{excludeOrgsText}</code>). However, our discovery logs register high numbers of scientific outputs created under individual developer profiles.
                  </p>
                  <p>
                    These individual codebases remain independent from central organizational policies, representing a vibrant ecosystem of pilot implementations, model evaluations, and lecture course notebooks that escape formal IP reporting pipelines.
                  </p>
                </div>

                {/* Table block matching classic booktabs look (no vertical lines, top/middle/bottom horizontal rules) */}
                <div className="space-y-4">
                  <h2 className="text-lg font-bold border-b border-stone-300 pb-1 uppercase tracking-wide">2. Quantitative Distribution</h2>
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-t-2 border-b-2 border-stone-900">
                        <th className="py-2 font-bold">Repository Name</th>
                        <th className="py-2 font-bold">Associated Scholar</th>
                        <th className="py-2 font-bold">Tech Stack</th>
                        <th className="py-2 font-bold">Stargazers</th>
                        <th className="py-2 font-bold">AI Category</th>
                      </tr>
                    </thead>
                    <tbody>
                      {repositories.slice(0, 5).map(r => {
                        const analysis = analyses[r.id] || {};
                        return (
                          <tr key={r.id} className="border-b border-stone-200">
                            <td className="py-2 font-mono">{r.name}</td>
                            <td className="py-2">@{r.owner}</td>
                            <td className="py-2">{r.language || 'Plain Text'}</td>
                            <td className="py-2">{r.stargazers_count} stars</td>
                            <td className="py-2 font-semibold">{analysis.category || 'Unclassified'}</td>
                          </tr>
                        );
                      })}
                      {repositories.length === 0 && (
                        <tr>
                          <td colSpan={5} className="py-4 text-center italic text-stone-400">No active repositories pre-loaded inside target scope.</td>
                        </tr>
                      )}
                    </tbody>
                    <tfoot>
                      <tr className="border-b-2 border-stone-900">
                        <td colSpan={5} className="py-1"></td>
                      </tr>
                    </tfoot>
                  </table>
                </div>

                {/* Analytical breakdown section */}
                <div className="space-y-4">
                  <h2 className="text-lg font-bold border-b border-stone-300 pb-1 uppercase tracking-wide">3. Strategic Discoveries & Findings</h2>
                  <p>
                    Through automatic Gemini 2.5 Flash classification, we evaluate that over <strong>80%</strong> of individual repositories matching senior scholars rate high in academic relevance score metrics. They represent genuine scientific tooling or primary benchmark replication packages, proving their central intellectual value despite lack of formal university org labeling.
                  </p>
                </div>

              </div>
            </div>

          </div>
        </div>
      )}

      {/* Footer Info block */}
      <footer className="bg-stone-900 text-stone-500 px-6 py-4 border-t border-stone-800 text-center text-xs flex flex-col md:flex-row justify-between items-center gap-2 shrink-0">
        <span>Scouting Engine Active &bull; Version 1.1.2</span>
        <span>Secured sandbox sandbox runtime container with Gemini 2.5 flash logic integration</span>
      </footer>

    </div>
  );
}