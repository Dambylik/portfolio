import { ArrowDown, ArrowUpRight, Github, Linkedin, MapPin } from 'lucide-react'

const github = 'https://github.com/Dambylik'
const linkedin = 'https://www.linkedin.com/in/olga-kapshai/'
const projects = [
  ['42_total_perspective_vortex','Decoding imagined movement','Signal processing','Can EEG recordings distinguish imagining a left fist from a right one? I filtered the signals, split them into labeled windows and implemented Common Spatial Patterns to extract features for classification.','Python · MNE · scikit-learn'],
  ['artigIAno','ArtigIAno','Conversational AI','A voice and chat assistant for artisans who need to manage jobs and find supplies while working. The project connects a conversational interface to task-specific tools through Mastra.','TypeScript · Next.js · Mastra'],
  ['42_Learn2Slither','A snake that learns to play','Reinforcement learning','Instead of programming a route to the food, I used Q-learning. Over thousands of games, the agent updates its estimate of which move will pay off in each situation.','Python · Q-learning'],
  ['42_multilayer-perceptron','A neural network from scratch','Deep learning','I built a classifier with NumPy to understand how a network learns. It uses 30 measurements per sample from the Wisconsin breast cancer dataset to distinguish benign and malignant tumors.','NumPy · Matplotlib'],
  ['MiniLLM-Lab','MiniLLM Lab','Language models','I built a small Python toolkit to load language models, inspect their vocabularies and run inference. It gives me a common setup for experimenting with different models.','PyTorch · Hugging Face'],
  ['42_dslr','Sorting students by grades','Exploratory data analysis','Which course grades help predict a student’s Hogwarts house? I used histograms and scatter plots to explore the data, then built a logistic regression classifier from scratch.','Python · Data visualization · Logistic regression'],
  ['42_ft_linear_regression','Estimating used car prices','Predictive modeling','How much does mileage tell us about a car’s price? I implemented gradient descent to fit a line to the data and plotted it against observed prices to see where predictions fell short.','Linear regression · Gradient descent'],
  ['BritneySparkle_chatbot','BritneySparkle','Chatbot design','I built a playful chatbot that answers questions with Britney Spears lyrics. A simple web interface sends each question to a Python backend and displays the reply.','Python · HTML'],
]
const roles = [
  ['2026','Hexagone AI','Machine Learning Engineer Intern','I worked with clients on sensitive data detection, ran demos and fine-tuned a named entity recognition model with LoRA. Recall rose from 82% to 96% on our evaluation set.'],
  ['2025 – 2026','AIMIGO','AI R&D Engineer Intern','I built data pipelines for retrieval with Amazon S3 and FAISS, prototyped a voice assistant and automated model evaluations with MLflow.'],
  ['2022 – 2023','BFORCURE','Sales Operations Project Manager','I coordinated R&D, production and external partners on public tenders and improved the quality of ERP and CRM data.'],
  ['2019 – 2022','COSMECARE','International Project Manager','I managed product development budgets of up to €500,000 and coordinated more than 20 partners to bring five products into production.'],
]

function Artwork({index}: {index:number}) {
  const range = (n:number) => Array.from({length:n},(_,i)=>i)
  const layers = [[2,3,4,5],[1,2,3,4,5,6],[1,2,3,4,5,6],[3,4]]
  return <svg viewBox="0 0 480 230" aria-hidden="true" fill="none" stroke="currentColor">
    {index===0 && range(24).map(i=><polyline key={i} strokeWidth="1.5" points={range(481).map(x=>{
      const y=55+i*5+Math.exp(-((x-240)**2)/15000)*(42*Math.sin(x/22+i/6)+17*Math.cos(x/10-i/8)+8*Math.sin(x/5+i/9))
      return [x,y].join(',')
    }).join(' ')}/>)}
    {index===1 && range(43).map(i=><path key={i} strokeWidth="5" strokeLinecap="round" d={`M${51+i*9} 115 v${-3-75*Math.sin(i*.22)**4*(.68+.32*Math.cos(i*1.7))} M${51+i*9} 115 v${3+75*Math.sin(i*.22)**4*(.68+.32*Math.cos(i*1.7))}`}/>)}
    {index===2 && <><path d="M92 166H154V66H233V166H310V100H350" strokeWidth="30" strokeLinejoin="round"/><circle cx="350" cy="100" r="15" fill="currentColor"/><circle cx="353" cy="95" r="3" fill="white"/><circle cx="397" cy="100" r="10" fill="#ff572c" stroke="none"/></>}
    {index===3 && layers.map((layer,i)=>layer.map(j=><g key={i+'-'+j}>
      {layers[i+1]?.map(k=><line key={k} x1={90+i*100} y1={10+j*30} x2={190+i*100} y2={10+k*30} opacity=".45"/>)}
      <circle cx={90+i*100} cy={10+j*30} r="8" fill="currentColor"/></g>))}
    {index===4 && ['Small','language','models'].map((word,i)=><g key={word} transform={`translate(${48+i*132} ${90+(i-1)**2*12})`}>
      <rect width="120" height="48" rx="10" strokeWidth="2"/>
      <text x="60" y="30" textAnchor="middle" fill="currentColor" stroke="none" fontFamily="monospace" fontSize="19">{word}</text>
    </g>)}
    {index===5 && ['#27539c','#b44220','#267257','#724492'].map((color,i)=><g key={color} fill={color} stroke="none">
      {range(24).map(j=><circle key={j} r="4" cx={160+i%2*157+Math.cos(j*2.4)*Math.sqrt(j)*13} cy={70+Math.floor(i/2)*90+Math.sin(j*2.4)*Math.sqrt(j)*8}/>)}
    </g>)}
    {index===6 && <><path d="M75 41L405 189" strokeWidth="3"/>
      {range(32).map(i=><circle key={i} cx={85+i*10} cy={46+i*4.48+Math.sin(i*2.1)*25+Math.cos(i*5)*10} r="4" fill="currentColor"/>)}</>}
    {index===7 && <g strokeWidth="4" strokeLinejoin="round">
      <path d="M104 42H275V111H159L126 135V111H104Z"/>
      <path d="M205 126H376V186H350V208L318 186H205Z" fill="currentColor"/>
      {[160,190,220].map(x=><circle key={x} cx={x} cy="77" r="5" fill="currentColor"/>)}
      <path d="M245 156H337" stroke="white"/>
    </g>}
  </svg>
}

export default function App() {
  return <>
    <header><a className="brand" href="#top">OK<span>.</span></a>
      <nav><a href="#projects">Projects</a><a href="#experience">Experience</a><a href="#contact">Contact <ArrowDown size={15}/></a></nav>
    </header>
    <main id="top">
      <section className="hero">
        <div><small><MapPin size={15}/> Paris, France</small>
          <h1>Olga <em>Kapshai</em></h1>
          <h3>AI engineer & project manager</h3>
          <p>I build AI tools for people at work, from detecting sensitive data in text to answering questions by voice. My background in international project management shapes how I work with users and teams.</p>
          <div className="links"><a className="button" href="#projects">Explore projects <ArrowDown size={18}/></a><a href={github} aria-label="GitHub"><Github/></a><a href={linkedin} aria-label="LinkedIn"><Linkedin/></a></div>
        </div>
        <div className="portrait"><img src={import.meta.env.BASE_URL+'olga.png'} alt="Olga Kapshai"/>
          <svg viewBox="0 0 400 440" aria-hidden="true"><ellipse cx="200" cy="220" rx="232" ry="155" transform="rotate(-48 200 220)" fill="none" stroke="currentColor" strokeWidth="1.4"/>
          <path d="M320 12 Q324 66 373 69 Q324 73 320 126 Q316 73 267 69 Q316 66 320 12" fill="currentColor"/></svg>
        </div>
      </section>
      <section id="projects"><div className="heading"><h2>Selected projects</h2><a href={github+'?tab=repositories'}>All repositories <ArrowUpRight size={17}/></a></div>
        <div className="grid">{projects.map(([repo,title,category,summary,stack],i)=><a className="project" key={repo} href={github+'/'+repo}>
          <div className="art"><Artwork index={i}/></div>
          <small>{category}</small><h3>{title}<ArrowUpRight/></h3><p>{summary}</p><b>{stack}</b>
        </a>)}</div>
      </section>
      <section id="experience"><h2>Experience</h2>
        {roles.map(([dates,company,role,description])=><article key={company}><small>{dates}</small><div><h3>{company}</h3><b>{role}</b></div><p>{description}</p></article>)}
      </section>
      <section id="education">
        <h2>Education</h2>
        <article><small>2024 – 2027</small><h3>École 42</h3><p>Data Architecture</p></article>
        <article><small>2018 – 2019</small><h3>MBA ESG Paris</h3><p>MBA in International Project Management</p></article>
      </section>
    </main>
    <footer id="contact"><h2>Let’s talk.</h2><a href="mailto:olgakapshai@protonmail.com">olgakapshai@protonmail.com <ArrowUpRight/></a><div className="links"><a href={linkedin}>LinkedIn ↗</a><a href={github}>GitHub ↗</a><a href="#top">Back to top ↑</a></div></footer>
  </>
}
