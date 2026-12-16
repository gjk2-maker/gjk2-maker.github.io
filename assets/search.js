// Skill search: a small taxonomy maps what a visitor types (or half-types) to canonical skills,
// then lists every project, demo, result or role on the site that shows that skill, plus related skills.
(function(){
  // Canonical skills: label, words that should find it, and the group it belongs to
  var SKILLS={
    python:{label:'Python',words:['python','pandas','numpy','scikit-learn','sklearn','jupyter','colab','notebook','coding','programming','code'],group:'Analytics'},
    sql:{label:'SQL',words:['sql','database','databases','query','queries','duckdb'],group:'Analytics'},
    ml:{label:'Machine learning',words:['machine learning','ml','xgboost','random forest','decision tree','svm','classifier','classification','supervised','model','models','modeling','modelling','ai model','scikit'],group:'Analytics'},
    predictive:{label:'Predictive analytics',words:['predictive','prediction','forecast','forecasting','regression','predict'],group:'Analytics'},
    nlp:{label:'NLP',words:['nlp','natural language','text','text mining','sentiment','tf-idf','tfidf','finbert','spacy','language model','transformer','transformers','tokenization'],group:'AI'},
    stats:{label:'Statistics',words:['statistics','statistical','correlation','hypothesis','p-value','significance','regression','ols','spearman','pearson','cross validation','cross-validation','econometrics'],group:'Analytics'},
    viz:{label:'Data visualization',words:['visualization','visualisation','dashboard','dashboards','charts','tableau','power bi','powerbi','d3','plotting'],group:'Analytics'},
    eval:{label:'Model evaluation',words:['evaluation','auc','roc','f1','precision','recall','confusion matrix','imbalance','imbalanced','validation','metrics'],group:'Analytics'},
    recsys:{label:'Recommender systems',words:['recommender','recommendation','recommendations','personalization'],group:'AI'},
    agentic:{label:'Agentic AI',words:['agentic','agents','agent','llm','llms','mcp','claude','genai','generative ai','gen ai','automation','ai','artificial intelligence','prompt'],group:'AI'},
    governance:{label:'AI governance',words:['governance','guardrails','human in the loop','human-in-the-loop','privacy','audit','responsible ai','ethics'],group:'AI'},
    finmodel:{label:'Financial modeling',words:['financial modeling','financial modelling','financial model','excel','dcf','discounted cash flow','npv','irr','fnpv','enpv','model build'],group:'Finance'},
    valuation:{label:'Valuation',words:['valuation','value','pricing','price','dcf','multiples','appraisal'],group:'Finance'},
    feasibility:{label:'Feasibility studies',words:['feasibility','project appraisal','appraisal','cost-benefit','cost benefit','pims','economic analysis','business case'],group:'Finance'},
    invest:{label:'Investment research',words:['investment research','equity research','research','investing','investment','stocks','equities','portfolio','markets','asset management','buy side','buy-side'],group:'Finance'},
    credit:{label:'Credit and risk',words:['credit','risk','lending','loans','loan','underwriting','collections','default','risk management'],group:'Finance'},
    vc:{label:'Venture capital',words:['venture','venture capital','vc','startups','startup','deal sourcing','sourcing','deals','private equity','pe'],group:'Finance'},
    infra:{label:'Infrastructure and public sector',words:['infrastructure','public sector','government','capital projects','public finance','ppp','public-private','municipal','city','policy'],group:'Finance'},
    em:{label:'Emerging markets and Africa',words:['africa','african','emerging markets','emerging market','uganda','kenya','east africa','frontier','development finance'],group:'Finance'},
    fintech:{label:'Fintech and mobile money',words:['fintech','mobile money','blockchain','payments','crypto','financial inclusion','digital finance'],group:'Finance'},
    sports:{label:'Sports analytics',words:['sports','sport','basketball','march madness','ncaa','bal','sports finance'],group:'Analytics'},
    strategy:{label:'Strategy and consulting',words:['strategy','consulting','case competition','business strategy','recommendation memo'],group:'Finance'},
    speaking:{label:'Public speaking',words:['public speaking','speaking','speaker','panel','panelist','presenting','presentation','presentations','communication','keynote','stage'],group:'Communication'},
    story:{label:'Storytelling',words:['storytelling','story telling','data storytelling','narrative','stories','writing','communication','explaining insights'],group:'Communication'}
  };
  // Everything on the site a visitor might be looking for, tagged only with skills it actually shows
  var ITEMS=[
    {t:'The African Thesis, Week 1',u:'/african-thesis/week-01/',k:'Live demo',d:'NLP on ten institutional outlooks: private capital reads Africa far more bullishly than the IMF.',s:['nlp','python','invest','em','viz','stats','story']},
    {t:'Carbon monoxide and life expectancy',u:'/demos/co-life-expectancy/',k:'Live demo',d:'38 OECD countries, 404 country-years: a weak pattern that falls apart under five checks.',s:['stats','viz','python','story']},
    {t:'Personal AI operations suite',u:'/notes/kascorp/',k:'Live demo',d:'Specialist agents with guardrails, privacy checks and a human approving every outgoing step.',s:['agentic','governance','python']},
    {t:'Airbnb complaint explorer',u:'/demos/airbnb-complaints/',k:'Live demo',d:'About one million New York reviews: complaint rates by borough, neighbourhood, host type and year.',s:['nlp','viz','stats','python','story']},
    {t:'Airbnb complaint classifier',u:'/work/#case-airbnb',k:'Case study',d:'About one million New York reviews, 12 text models, four complaint types and a recommender.',s:['nlp','ml','python','eval','recsys','viz']},
    {t:'Used-car pricing model',u:'/work/#case-cars',k:'Case study',d:'XGBoost explained 84% of price variation; local income and density barely registered.',s:['ml','predictive','stats','python','valuation','viz']},
    {t:'IMDB review classification',u:'/work/#case-imdb',k:'Case study',d:'Text representations against classifiers, a cost-benefit view of errors and 10-fold cross-validation.',s:['nlp','ml','eval','python']},
    {t:'NYC capital-project indicators',u:'/work/#progress',k:'In progress',d:'Project typology and performance indicators from NYC Open Data, shown in Tableau and Power BI and presented to stakeholders.',s:['viz','infra','predictive','story','speaking']},
    {t:'Sports finance feasibility',u:'/work/#progress',k:'In progress',d:'A 20-year model comparing private and public-private arena financing for a BAL franchise.',s:['finmodel','feasibility','valuation','sports','em','infra']},
    {t:'Top Gun Investors League, 1st',u:'/work/#recognition',k:'Recognition',d:'A stock portfolio through a volatile quarter: +7.80% against +1.34% for the S&P 100.',s:['invest']},
    {t:'March Data Crunch Madness, 3rd',u:'/work/#recognition',k:'Recognition',d:'A three-part tournament prediction system: 60+ features, 70.8% accuracy through Round 2.',s:['ml','predictive','sports','stats']},
    {t:'Fordham Consulting Case Competition, 3rd',u:'/work/#recognition',k:'Recognition',d:"ESPN's streaming strategy: a DCF, 3 options on 8 criteria, 6 variables stress-tested.",s:['finmodel','valuation','strategy','speaking','story']},
    {t:'CapitalSavvy, Investment Associate (Lead)',u:'/about/',k:'Experience',d:'Appraising public infrastructure projects in Uganda, 2024 to 2025.',s:['feasibility','infra','em','finmodel']},
    {t:'Consumer-finance credit analytics',u:'/about/',k:'Experience',d:'Credit and risk analytics for a consumer-finance business.',s:['credit','fintech','em']},
    {t:"NYC Mayor's Office of Operations",u:'/',k:'Now',d:'Data analytics and project management intern since August 2026.',s:['viz','infra']},
    {t:'Venture Cooperative, Cohort 11',u:'/',k:'Now',d:'Venture capital fellowship focused on deal sourcing.',s:['vc']},
    {t:'Kampala Blockchain Summit panel',u:'/about/',k:'On stage',d:'Making the case for microtransactions on mobile money.',s:['fintech','speaking','em']},
    {t:'Fordham MSBA, CFA Level II candidate, FMVA',u:'/about/',k:'Credentials',d:'Business analytics master’s (Dec 2026), CFA Program Level II candidate, FMVA.',s:['finmodel','invest','python','sql','ml']},
    {t:'Toolkit',u:'/about/#toolkit',k:'Skills',d:'Financial modeling, DCF, credit, Python, SQL, Power BI, Tableau, machine learning, agentic AI, NLP.',s:['finmodel','valuation','invest','vc','credit','python','sql','viz','predictive','ml','agentic','governance','nlp','speaking','story']}
  ];
  var SUGGEST=['python','ml','finmodel','nlp','viz','infra'];

  function norm(s){return (s||'').toLowerCase().replace(/[^a-z0-9\-\+ ]/g,' ').replace(/\s+/g,' ').trim()}
  // which canonical skills does a query point at? exact word or phrase hits first, then prefixes ("pyth", "machine")
  function skillsFor(q){
    q=norm(q);if(!q)return [];
    var hits=[];
    Object.keys(SKILLS).forEach(function(id){
      var S=SKILLS[id],best=0;
      [norm(S.label)].concat(S.words).forEach(function(w){
        w=norm(w);
        if(q===w)best=Math.max(best,3);
        else if((' '+q+' ').indexOf(' '+w+' ')>-1&&w.length>2)best=Math.max(best,2);
        else if(q.length>=3&&w.indexOf(q)===0)best=Math.max(best,1);
      });
      if(best)hits.push([id,best]);
    });
    hits.sort(function(a,b){return b[1]-a[1]});
    var top=hits.length?hits[0][1]:0;
    return hits.filter(function(h){return h[1]===top}).map(function(h){return h[0]}).slice(0,3);
  }
  function related(ids,found){
    var c={};
    found.forEach(function(it){it.s.forEach(function(s){if(ids.indexOf(s)<0)c[s]=(c[s]||0)+1})});
    return Object.keys(c).sort(function(a,b){return c[b]-c[a]}).slice(0,5);
  }
  function textMatch(q){
    q=norm(q);if(q.length<3)return [];
    return ITEMS.filter(function(it){return norm(it.t+' '+it.d).indexOf(q)>-1});
  }

  // ---- UI ----
  var dlg=document.createElement('div');
  dlg.className='sx';dlg.hidden=true;dlg.setAttribute('role','dialog');dlg.setAttribute('aria-modal','true');dlg.setAttribute('aria-label','Search skills and projects');
  dlg.innerHTML='<div class="sx-back" data-close></div><div class="sx-panel">'+
    '<div class="sx-bar"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>'+
    '<input id="sx-q" type="search" autocomplete="off" spellcheck="false" placeholder="Search a skill, tool or topic: Python, valuation, NLP…" aria-label="Search skills, tools or topics">'+
    '<button type="button" class="sx-x" data-close aria-label="Close search">Esc</button></div>'+
    '<div class="sx-body" id="sx-body" aria-live="polite"></div></div>';
  document.body.appendChild(dlg);
  var input=dlg.querySelector('#sx-q'),body=dlg.querySelector('#sx-body'),lastFocus=null;

  function chip(id){return '<button type="button" class="sx-chip" data-skill="'+id+'">'+SKILLS[id].label+'</button>'}
  function row(it,ids){
    var tags=it.s.filter(function(s){return ids.indexOf(s)>-1}).map(function(s){return '<span>'+SKILLS[s].label+'</span>'}).join('');
    return '<a class="sx-item" href="'+it.u+'"><span class="sx-kind">'+it.k+'</span><strong>'+esc(it.t)+'</strong><span class="sx-desc">'+esc(it.d)+'</span>'+(tags?'<span class="sx-tags">'+tags+'</span>':'')+'</a>';
  }
  function esc(s){return s.replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function home(){
    var groups={};
    Object.keys(SKILLS).forEach(function(id){var g=SKILLS[id].group;(groups[g]=groups[g]||[]).push(id)});
    body.innerHTML='<p class="sx-hint">Type any skill, tool or topic, even half a word. Or start from one of these:</p>'+
      '<div class="sx-chips">'+SUGGEST.map(chip).join('')+'</div>'+
      ['Finance','Analytics','AI','Communication'].map(function(g){return '<div class="sx-group"><span>'+g+'</span><div class="sx-chips">'+groups[g].map(chip).join('')+'</div></div>'}).join('');
  }
  function run(q){
    if(!norm(q)){home();return}
    var ids=skillsFor(q),found;
    if(ids.length){
      found=ITEMS.filter(function(it){return it.s.some(function(s){return ids.indexOf(s)>-1})});
      var names=ids.map(function(id){return SKILLS[id].label}).join(', ');
      var shown=found.filter(function(it){return it.k!=='Skills'&&it.k!=='Credentials'}).length;
      var head=shown?'<p class="sx-yes"><b>Yes.</b> '+names+(ids.length>1?' show up in ':' shows up in ')+shown+' place'+(shown>1?'s':'')+' on this site.</p>'
                   :'<p class="sx-yes"><b>Listed.</b> '+names+(ids.length>1?' are':' is')+' in his toolkit; ask him for an example.</p>';
      var rel=related(ids,found);
      body.innerHTML=head+'<div class="sx-list">'+found.map(function(it){return row(it,ids)}).join('')+'</div>'+
        (rel.length?'<div class="sx-group"><span>Related skills</span><div class="sx-chips">'+rel.map(chip).join('')+'</div></div>':'');
    }else{
      found=textMatch(q);
      if(found.length){body.innerHTML='<p class="sx-yes">Pages mentioning “'+esc(q)+'”:</p><div class="sx-list">'+found.map(function(it){return row(it,[])}).join('')+'</div>';return}
      body.innerHTML='<p class="sx-no">Nothing on the site matches “'+esc(q)+'” yet. Try one of these, or <a href="https://calendar.app.google/n6YieH3ii2R3nRpr7" target="_blank" rel="noopener">ask Jonathan directly</a>.</p><div class="sx-chips">'+SUGGEST.map(chip).join('')+'</div>';
    }
  }
  function open(q){
    lastFocus=document.activeElement;dlg.hidden=false;document.documentElement.classList.add('sx-open');
    input.value=q||'';run(input.value);setTimeout(function(){input.focus();input.select()},10);
  }
  function close(){dlg.hidden=true;document.documentElement.classList.remove('sx-open');if(lastFocus&&lastFocus.focus)lastFocus.focus()}
  window.openSkillSearch=open;

  input.addEventListener('input',function(){run(input.value)});
  dlg.addEventListener('click',function(e){
    var c=e.target.closest('[data-skill]');
    if(c){input.value=SKILLS[c.dataset.skill].label;run(input.value);input.focus();return}
    if(e.target.closest('[data-close]'))close();
    if(e.target.closest('.sx-item'))close();
  });
  dlg.addEventListener('keydown',function(e){
    if(e.key==='Escape'){e.preventDefault();close();return}
    var items=[].slice.call(dlg.querySelectorAll('.sx-item'));
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){
      if(!items.length)return;e.preventDefault();
      var i=items.indexOf(document.activeElement);
      i=e.key==='ArrowDown'?Math.min(items.length-1,i+1):i-1;
      (i<0?input:items[i]).focus();
    }
    if(e.key==='Tab'){ // keep focus inside the dialog
      var f=[].slice.call(dlg.querySelectorAll('input,button,a')),first=f[0],last=f[f.length-1];
      if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
      else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
    }
  });
  document.addEventListener('keydown',function(e){
    var typing=/input|textarea|select/i.test((e.target.tagName||''))||e.target.isContentEditable;
    if((e.key==='k'||e.key==='K')&&(e.metaKey||e.ctrlKey)){e.preventDefault();dlg.hidden?open():close()}
    else if(e.key==='/'&&!typing&&dlg.hidden){e.preventDefault();open()}
  });
  // anything with data-search opens the panel, pre-filled with its value
  document.addEventListener('click',function(e){
    var t=e.target.closest('[data-search]');
    if(t){e.preventDefault();open(t.dataset.search)}
  });
  var mac=/Mac|iPhone|iPad/.test(navigator.platform||'');
  [].forEach.call(document.querySelectorAll('.kbd-k'),function(k){k.textContent=mac?'⌘K':'Ctrl K'});
})();
