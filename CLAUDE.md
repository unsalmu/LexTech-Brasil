# CLAUDE.md — LexTech Brasil: Portuguese for Legal Engineers

## 🎯 Project Overview

**LexTech Brasil** is a mobile + web language learning application designed for legal engineers
who need to learn Brazilian Portuguese for professional purposes. The company is expanding
operations into Brazil and needs its legal engineering team to become proficient in the
terminology, systems, and cultural context of Brazilian law and legal technology.

**Target Users:** Legal engineers (non-native Portuguese speakers) who need to:
- Navigate Brazil's court systems and filing platforms
- Read and draft legal documents in Portuguese
- Communicate with Brazilian lawyers, judges, and legal tech teams
- Understand LGPD compliance and data privacy terminology
- Use electronic judicial systems (PJe) and court databases

---

## 📐 Tech Stack

| Layer         | Technology              | Notes                                    |
|---------------|-------------------------|------------------------------------------|
| Frontend      | React Native + Expo     | Cross-platform (iOS, Android, Web)       |
| Web Deploy    | Netlify (PWA)           | Progressive Web App for instant access   |
| Mobile Deploy | EAS Build → App Stores  | Apple App Store + Google Play             |
| Backend       | Node.js + FastAPI       | API layer for content management          |
| Database      | Supabase (PostgreSQL)   | Auth, real-time DB, file storage          |
| CI/CD         | GitHub Actions          | Automated builds and deployments          |
| Hosting       | AWS EU (eu-central-1)   | Frankfurt region — TR deployment target   |

---

## 🏛️ BRAZILIAN JUDICIAL SYSTEM — COMPLETE REFERENCE

### Court Hierarchy (Top to Bottom)

```
┌─────────────────────────────────────────────────────┐
│              STF — Supremo Tribunal Federal          │
│      (Supreme Federal Court — Constitutional)        │
│           11 Ministros · Brasília                    │
│        Guardian of the Constitution                  │
│   ADI, ADC, ADPF, Recurso Extraordinário            │
├─────────────────────────────────────────────────────┤
│             STJ — Superior Tribunal de Justiça       │
│      (Superior Court of Justice — Federal Law)       │
│           33 Ministros · Brasília                    │
│     Uniform interpretation of federal law            │
│          Recurso Especial (REsp)                     │
├──────────────┬──────────────┬───────────────────────┤
│  COMMON      │  LABOR       │  SPECIALIZED          │
│  JUSTICE     │  JUSTICE     │  JUSTICE              │
│              │              │                       │
│  TRFs (6)    │  TST         │  TSE (Electoral)      │
│  TJs (27)    │  TRTs (24)   │  STM (Military)       │
│  Varas       │  Varas do    │  TREs (27)            │
│  Federais    │  Trabalho    │  Auditorias           │
│  Varas       │              │  Militares            │
│  Estaduais   │              │                       │
└──────────────┴──────────────┴───────────────────────┘
```

### Superior Courts (Tribunais Superiores)

#### STF — Supremo Tribunal Federal
- **Role:** Constitutional court, highest judicial body in Brazil
- **Composition:** 11 Ministros (Justices), appointed by President, confirmed by Senate
- **Key jurisdiction:**
  - Ação Direta de Inconstitucionalidade (ADI) — Direct action of unconstitutionality
  - Ação Declaratória de Constitucionalidade (ADC) — Declaratory action of constitutionality
  - Arguição de Descumprimento de Preceito Fundamental (ADPF) — Breach of fundamental precept
  - Recurso Extraordinário (RE) — Extraordinary appeal (constitutional matters)
  - Súmula Vinculante — Binding precedent (since Constitutional Amendment 45/2004)
- **Decision bodies:** Tribunal Pleno (full court), 1ª Turma, 2ª Turma
- **Sessions broadcast live** on TV Justiça since 2002

#### STJ — Superior Tribunal de Justiça
- **Role:** Highest court for non-constitutional federal law matters
- **Composition:** 33 Ministros (1/3 federal appellate judges, 1/3 state appellate, 1/3 lawyers/prosecutors)
- **Key jurisdiction:**
  - Recurso Especial (REsp) — Special appeal (federal law interpretation)
  - Homologação de Sentença Estrangeira — Homologation of foreign judgments
  - Carta Rogatória — Letters rogatory (international judicial cooperation)
  - Conflito de Competência — Jurisdiction conflicts between courts
- **Decision bodies:** Corte Especial, Seções, Turmas

#### TST — Tribunal Superior do Trabalho
- **Role:** Highest labor court in Brazil
- **Composition:** 27 Ministros
- **Key jurisdiction:**
  - Recurso de Revista (RR) — Review appeal for labor law
  - Dissídio Coletivo — Collective labor disputes
  - CLT (Consolidação das Leis do Trabalho) interpretation
  - Súmulas and OJs (Orientações Jurisprudenciais)
- **2017 Labor Reform (Law No. 13.467)** significantly changed labor proceedings

#### TSE — Tribunal Superior Eleitoral
- **Role:** Highest electoral court, manages presidential elections
- **Composition:** 7 members (3 STF, 2 STJ, 2 lawyers appointed by President)
- **Key jurisdiction:** Election disputes, party registration, campaign regulation

#### STM — Superior Tribunal Militar
- **Role:** Highest military court
- **Jurisdiction:** Armed forces criminal matters

### Federal Regional Courts (TRFs)

| Court | HQ            | Jurisdiction                                                      |
|-------|---------------|-------------------------------------------------------------------|
| TRF-1 | Brasília     | AC, AM, AP, BA, GO, MA, MT, PA, PI, RO, RR, TO + Distrito Federal |
| TRF-2 | Rio de Janeiro| Rio de Janeiro, Espírito Santo                                    |
| TRF-3 | São Paulo    | São Paulo, Mato Grosso do Sul                                     |
| TRF-4 | Porto Alegre | Paraná, Rio Grande do Sul, Santa Catarina                          |
| TRF-5 | Recife       | Alagoas, Ceará, Paraíba, Pernambuco, Rio Grande do Norte, Sergipe |
| TRF-6 | Belo Horizonte| Minas Gerais (created 2021, installed Aug 2022)                   |

- **Judges:** Called "Desembargadores Federais"
- **Role:** Second instance (appellate) for federal cases
- **First instance:** Varas Federais (federal trial courts) in each state

### State Justice (Justiça Estadual)

Each of Brazil's 26 states + Distrito Federal has:
- **TJ (Tribunal de Justiça)** — State Court of Appeals (2nd instance)
  - Judges called "Desembargadores"
  - Organized into Câmaras (Cível, Criminal, Empresarial, etc.)
- **Varas Estaduais** — State trial courts (1st instance)
  - Varas Cíveis, Varas Criminais, Varas de Família, Varas de Fazenda Pública
  - Judges called "Juízes de Direito"
- **Juizados Especiais** — Small claims courts (up to 40x minimum wage)

### Labor Justice (Justiça do Trabalho)

| Level        | Court                                    | Judges                |
|-------------|------------------------------------------|-----------------------|
| 3rd instance | TST (Brasília)                          | 27 Ministros          |
| 2nd instance | TRTs (24 regional courts)               | Desembargadores       |
| 1st instance | Varas do Trabalho (labor trial courts)  | Juízes do Trabalho    |

**Key TRTs for Legal Engineers:**
- TRT-1: Rio de Janeiro
- TRT-2: São Paulo (capital, 94 judges)
- TRT-3: Minas Gerais
- TRT-15: Campinas/SP (interior of São Paulo, 599 municipalities)

---

## 📄 COURT DECISION STRUCTURE (Acórdão)

Brazilian appellate court decisions (Acórdãos) follow a standard structure:

### Metadata Fields

| Portuguese               | English                     | Description                                       |
|--------------------------|-----------------------------|---------------------------------------------------|
| Número do Processo       | Case Number                 | Unique identifier (CNJ numbering system)          |
| Classe Processual        | Case Type/Class             | e.g., RE, REsp, HC, MS, ADI, Rcl                 |
| Relator(a)               | Reporting Justice           | Judge in charge of drafting the decision          |
| Órgão Julgador           | Judging Body                | Turma, Câmara, Seção, Plenário                    |
| Data do Julgamento       | Judgment Date               | When the case was decided                         |
| Data de Publicação       | Publication Date            | When published in the official gazette (DJe)      |
| Ementa                   | Summary/Syllabus            | Official summary of the decision's key points     |
| Partes                   | Parties                     | Recorrente/Recorrido, Autor/Réu, Impetrante etc.  |
| Advogados                | Attorneys                   | Legal representatives of each party               |
| Procurador               | Prosecutor                  | If Ministério Público is involved                 |
| Origem                   | Court of Origin             | Lower court from which the case was appealed      |
| Votação                  | Voting                      | Unanimidade (unanimous) or Maioria (majority)     |

### Decision Components

| Portuguese         | English              | Description                                      |
|--------------------|----------------------|--------------------------------------------------|
| Ementa             | Summary/Syllabus     | Concise summary of ratio decidendi               |
| Relatório          | Report               | Factual and procedural history                   |
| Fundamentação/Voto | Legal Reasoning/Vote | Each justice's individual vote and reasoning      |
| Dispositivo        | Operative Part       | The actual ruling (provimento, improvimento etc.) |

### Common Decision Outcomes

| Portuguese                         | English                            |
|------------------------------------|------------------------------------|
| Recurso provido                    | Appeal granted                     |
| Recurso improvido / negado         | Appeal denied                      |
| Recurso parcialmente provido       | Appeal partially granted           |
| Recurso não conhecido              | Appeal not admitted/cognized       |
| Prejudicado                        | Moot / prejudiced                  |
| Conflito de competência            | Jurisdiction conflict              |
| Por unanimidade                    | Unanimously                        |
| Por maioria                        | By majority                        |

---

## 📚 CORE LEGAL VOCABULARY — CATEGORIZED

### Category 1: Processo (Proceedings & Procedure)

| Portuguese               | English                        | Context                                          |
|--------------------------|--------------------------------|--------------------------------------------------|
| Processo                 | Lawsuit / Case / Proceeding    | General term for any legal case                  |
| Ação                     | Action / Lawsuit               | Legal action filed by a party                    |
| Petição Inicial          | Initial Petition / Complaint   | Document that initiates a lawsuit                |
| Contestação              | Answer / Defense               | Defendant's response to the complaint            |
| Citação                  | Service of Process             | Formal notification to defendant of the action   |
| Intimação                | Notice / Notification          | Communication of a procedural act to a party     |
| Despacho                 | Order / Dispatch               | Judge's procedural order (non-decisory)          |
| Decisão Interlocutória   | Interlocutory Decision         | Mid-process ruling that doesn't end the case     |
| Sentença                 | Judgment / Sentence            | First-instance decision resolving the merits     |
| Acórdão                  | Appellate Decision             | Collegial decision by a panel of judges          |
| Trânsito em Julgado      | Res Judicata / Final Judgment  | Decision becomes unappealable and final          |
| Distribuição             | Case Assignment                | Random assignment of case to a judge/court       |
| Autos                    | Case File / Record             | Complete set of documents in a case              |
| Conclusão                | Submission to Judge            | Case sent to judge for decision                  |
| Diligência               | Diligence / Procedural Act     | Act performed outside the court (inspection etc.)|
| Prazo                    | Deadline / Time Limit          | Procedural time limit                            |
| Tempestivo               | Timely (within deadline)       | Filed within the legal time limit                |
| Intempestivo             | Untimely (out of deadline)     | Filed outside the legal time limit               |
| Preclusão                | Preclusion                     | Loss of right to perform a procedural act        |
| Prescrição               | Statute of Limitations         | Loss of right to bring an action                 |
| Decadência               | Forfeiture / Lapse             | Loss of a substantive right over time            |

### Category 2: Recursos (Appeals)

| Portuguese                     | English                          | Context                                    |
|--------------------------------|----------------------------------|--------------------------------------------|
| Recurso                        | Appeal                           | General term for challenging a decision    |
| Apelação                       | Appeal (from 1st instance)       | Appeal against a sentença                  |
| Agravo de Instrumento          | Interlocutory Appeal             | Against interlocutory decisions            |
| Agravo Interno / Regimental    | Internal Appeal                  | Against monocratic decisions of a relator  |
| Embargos de Declaração         | Clarification Appeal             | To correct obscurity, contradiction, omission |
| Embargos Infringentes          | Infringement Appeal              | When appellate decision partially changes 1st |
| Embargos de Divergência        | Divergence Appeal                | When panels of same court disagree         |
| Recurso Especial (REsp)        | Special Appeal (to STJ)          | Federal law interpretation issues          |
| Recurso Extraordinário (RE)    | Extraordinary Appeal (to STF)    | Constitutional issues                      |
| Recurso Ordinário (RO)         | Ordinary Appeal                  | Standard appeal (esp. labor courts)        |
| Recurso de Revista (RR)        | Review Appeal (labor, to TST)    | Against TRT decisions on legal divergence  |
| Recurso Adesivo                | Cross-Appeal                     | Dependent on the main appeal               |
| Efeito Devolutivo              | Devolutive Effect                | Transfers matter to higher court           |
| Efeito Suspensivo              | Suspensive Effect                | Suspends execution of the decision         |
| Juízo de Admissibilidade       | Admissibility Review             | Pre-screening before appeal is sent up     |
| Prequestionamento              | Prior Consideration              | Issue must have been raised below          |
| Repercussão Geral              | General Repercussion             | Constitutional significance test (STF)     |

### Category 3: Partes e Sujeitos Processuais (Parties & Actors)

| Portuguese                | English                        | Context                                     |
|---------------------------|--------------------------------|---------------------------------------------|
| Autor / Autora            | Plaintiff                      | Person who files the action                 |
| Réu / Ré                  | Defendant                      | Person against whom the action is filed     |
| Recorrente                | Appellant                      | Party who files the appeal                  |
| Recorrido(a)              | Appellee / Respondent          | Party responding to the appeal              |
| Impetrante                | Petitioner (mandado de segurança) | Who files a writ                         |
| Impetrado(a)              | Respondent authority           | Authority against whom writ is filed        |
| Litisconsorte             | Co-litigant                    | Additional party on same side               |
| Terceiro Interessado      | Interested Third Party         | Non-party with interest in the case         |
| Juiz(a)                   | Judge (1st instance)           | Trial court judge                           |
| Desembargador(a)          | Appellate Judge                | 2nd instance judge (TJ, TRF, TRT)          |
| Ministro(a)               | Justice/Minister               | Judge of a Superior Court (STF, STJ, TST)   |
| Relator(a)                | Reporting Judge                | Judge responsible for drafting the decision |
| Revisor(a)                | Reviewing Judge                | Second judge to review (some courts)        |
| Procurador(a)             | Prosecutor                     | Member of Ministério Público                |
| Advogado(a)               | Attorney / Lawyer              | Legal representative                        |
| Defensor(a) Público(a)    | Public Defender                | State-provided legal counsel                |
| Perito(a)                 | Expert Witness                 | Court-appointed technical expert            |
| Oficial de Justiça        | Process Server / Bailiff       | Court officer who delivers citations        |
| Escrivão(ã)               | Court Clerk                    | Responsible for case file management        |

### Category 4: Tipos de Ação (Types of Legal Action)

| Portuguese                              | English                              |
|-----------------------------------------|--------------------------------------|
| Ação Civil Pública                      | Public Civil Action                  |
| Ação Popular                            | Popular Action (citizen lawsuit)     |
| Ação Rescisória                         | Action to Rescind Final Judgment     |
| Ação de Execução                        | Enforcement Action                   |
| Ação Cautelar                           | Precautionary Action                 |
| Ação de Indenização                     | Damages Action                       |
| Ação de Cobrança                        | Collection Action                    |
| Ação Trabalhista / Reclamação Trabalhista| Labor Claim                         |
| Mandado de Segurança                    | Writ of Mandamus                     |
| Habeas Corpus                           | Habeas Corpus                        |
| Habeas Data                             | Right to access personal records     |
| Mandado de Injunção                     | Writ of Injunction (omission)        |
| Dissídio Individual                     | Individual Labor Dispute             |
| Dissídio Coletivo                       | Collective Labor Dispute             |
| Execução Fiscal                         | Tax Enforcement                      |
| Precatório                              | Government Payment Order             |

### Category 5: Tutelas e Medidas Urgentes (Injunctions & Urgent Measures)

| Portuguese                  | English                          |
|-----------------------------|----------------------------------|
| Tutela de Urgência          | Emergency Injunction             |
| Tutela Antecipada           | Preliminary Injunction           |
| Tutela Cautelar             | Precautionary Measure            |
| Tutela de Evidência         | Evidence-based Injunction        |
| Liminar                     | Preliminary/Temporary Order      |
| Medida Cautelar             | Precautionary Measure            |
| Suspensão de Segurança      | Security Suspension              |

### Category 6: Execução (Enforcement)

| Portuguese                  | English                         |
|-----------------------------|---------------------------------|
| Execução                    | Enforcement / Execution         |
| Cumprimento de Sentença     | Sentence Enforcement            |
| Penhora                     | Seizure / Attachment of assets  |
| Leilão                      | Public Auction                  |
| Arrematação                 | Purchase at auction             |
| Liquidação                  | Liquidation / Calculation       |
| Alvará                      | Court Authorization             |
| Precatório                  | Government Payment Order        |
| RPV (Requisição de Pequeno Valor)| Small Value Requisition    |

### Category 7: Direito do Trabalho (Labor Law)

| Portuguese                         | English                                |
|------------------------------------|----------------------------------------|
| CLT (Consolidação das Leis do Trabalho) | Consolidation of Labor Laws       |
| Empregado(a)                       | Employee                               |
| Empregador(a)                      | Employer                               |
| Vínculo Empregatício               | Employment Relationship                |
| Carteira de Trabalho (CTPS)        | Work Card / Employment Record          |
| Justa Causa                        | Just Cause (for termination)           |
| Rescisão                           | Termination / Severance                |
| Aviso Prévio                       | Prior Notice (termination)             |
| FGTS (Fundo de Garantia)           | Severance Indemnity Fund               |
| Hora Extra                         | Overtime                               |
| Adicional Noturno                  | Night Shift Premium                    |
| Insalubridade                      | Unhealthy Work Conditions Premium      |
| Periculosidade                     | Hazardous Work Premium                 |
| Convenção Coletiva                 | Collective Bargaining Agreement        |
| Acordo Coletivo                    | Collective Agreement (specific company)|
| Sindicato                          | Trade Union / Labor Union              |
| Sentença Normativa                 | Normative Sentence (collective ruling) |
| Equiparação Salarial               | Salary Equalization                    |
| Reforma Trabalhista (2017)         | Labor Reform (Law 13.467/2017)         |

### Category 8: LGPD & Data Privacy

| Portuguese                              | English                                 |
|-----------------------------------------|-----------------------------------------|
| LGPD (Lei Geral de Proteção de Dados)   | General Data Protection Law             |
| ANPD (Autoridade Nacional de Proteção de Dados) | National Data Protection Authority |
| Dados Pessoais                          | Personal Data                           |
| Dados Pessoais Sensíveis                | Sensitive Personal Data                 |
| Titular dos Dados                       | Data Subject                            |
| Controlador                             | Data Controller                         |
| Operador                                | Data Processor                          |
| Encarregado (DPO)                       | Data Protection Officer                 |
| Tratamento de Dados                     | Data Processing                         |
| Consentimento                           | Consent                                 |
| Legítimo Interesse                      | Legitimate Interest                     |
| Base Legal                              | Legal Basis                             |
| Finalidade                              | Purpose                                 |
| Necessidade                             | Necessity                               |
| Anonimização                            | Anonymization                           |
| Pseudonimização                         | Pseudonymization                        |
| Relatório de Impacto (RIPD)             | Data Protection Impact Assessment       |
| Incidente de Segurança                  | Security Incident / Data Breach         |
| Transferência Internacional de Dados    | International Data Transfer             |
| Cláusulas Contratuais Padrão           | Standard Contractual Clauses (SCCs)     |
| Portabilidade de Dados                  | Data Portability                        |

**LGPD Penalties:** Max 2% of revenue in Brazil, capped at R$50 million per infraction.

### Category 9: Legal Technology & Systems

| Portuguese                           | English                              |
|--------------------------------------|--------------------------------------|
| PJe (Processo Judicial Eletrônico)   | Electronic Judicial Process          |
| CNJ (Conselho Nacional de Justiça)   | National Council of Justice          |
| Certificado Digital (ICP-Brasil)     | Digital Certificate                  |
| Assinatura Eletrônica               | Electronic Signature                 |
| Diário da Justiça Eletrônico (DJe)  | Electronic Justice Gazette           |
| Jurimetria                           | Jurimetrics / Legal Analytics        |
| Jurisprudência                       | Case Law / Jurisprudence             |
| Súmula                               | Binding Summary / Precedent          |
| Súmula Vinculante                    | Binding Precedent                    |
| OAB (Ordem dos Advogados do Brasil)  | Brazilian Bar Association            |
| Consulta Processual                  | Case Lookup / Case Search            |
| Pauta de Julgamento                  | Trial Docket / Hearing Schedule      |
| Gov.br                               | Brazilian Gov Digital Identity       |
| e-Social                             | Digital payroll/labor reporting      |

### Category 10: Contratos (Contracts)

| Portuguese                                  | English                              |
|---------------------------------------------|--------------------------------------|
| Contrato                                    | Contract                             |
| Contrato de Prestação de Serviços           | Service Agreement                    |
| Cláusula Contratual                         | Contractual Clause                   |
| Cláusula de Confidencialidade               | Non-Disclosure Clause                |
| Cláusula Penal / Multa Contratual           | Penalty Clause                       |
| Cláusula de Foro                            | Forum Selection Clause               |
| Cláusula de Rescisão                        | Termination Clause                   |
| Distrato                                    | Contract Termination Agreement       |
| Aditivo Contratual                          | Contract Amendment / Addendum        |
| Código Civil                                | Civil Code (Law 10.406/2002)         |
| Código de Defesa do Consumidor (CDC)        | Consumer Protection Code             |
| Código de Processo Civil (CPC)              | Civil Procedure Code (Law 13.105/2015)|
| Responsabilidade Civil                      | Civil Liability                      |
| Danos Morais                                | Moral Damages / Pain and Suffering   |
| Danos Materiais                             | Material / Compensatory Damages      |
| Pessoa Física (PF)                          | Natural Person / Individual          |
| Pessoa Jurídica (PJ)                        | Legal Entity / Corporation           |
| CNPJ                                        | Corporate Tax ID                     |
| CPF                                         | Individual Tax ID                    |

### Category 11: Latin Expressions in Brazilian Law

| Latin                    | Meaning in Brazilian Law                            |
|--------------------------|-----------------------------------------------------|
| Ad causam                | Relating to the case (legitimidade ad causam)       |
| Prima facie              | At first sight                                      |
| Erga omnes               | Against all / binding on everyone                   |
| Inter partes             | Between the parties only                            |
| Mutatis mutandis         | With necessary changes                              |
| In dubio pro reo         | In doubt, favor the defendant                       |
| Habeas corpus            | Right to be brought before a judge                  |
| Habeas data              | Right to access one's own records                   |
| Jus postulandi           | Right to petition (without a lawyer, in labor court)|
| Ex officio               | On the court's own initiative                       |
| Fumus boni juris         | Appearance of good right                            |
| Periculum in mora        | Danger in delay                                     |
| Reformatio in pejus      | Worsening the appellant's situation on appeal       |

---

## 🎮 GAMIFICATION SYSTEM DESIGN

### XP & Leveling

| Level   | Title (PT)               | Title (EN)          | XP Required |
|---------|--------------------------|---------------------|-------------|
| 1       | Estagiário               | Intern              | 0           |
| 2       | Analista Júnior          | Junior Analyst      | 500         |
| 3       | Analista Pleno           | Mid Analyst         | 1,500       |
| 4       | Analista Sênior          | Senior Analyst      | 3,500       |
| 5       | Coordenador Legal Tech   | Legal Tech Lead     | 7,000       |
| 6       | Gerente de Operações     | Operations Manager  | 12,000      |
| 7       | Diretor Jurídico         | Legal Director      | 20,000      |
| 8       | Sócio / Partner          | Partner             | 35,000      |

### XP Sources

- Flashcard correct: +10 XP
- Flashcard streak (5+): +25 XP bonus
- Lesson completed: +50 XP
- AI Conversation (5+ min): +75 XP
- Document translation exercise: +100 XP
- Daily goal completed: +50 XP bonus
- Perfect week (7 days): +200 XP bonus

### Streak System
- Daily streak counter (like Duolingo fire)
- Streak freeze available (1 per week)
- Milestone rewards: 7-day, 30-day, 100-day, 365-day

### Achievement Badges

| Badge                  | Criteria                                              |
|------------------------|-------------------------------------------------------|
| ⚖️ Constitucionalista | Complete all STF/Constitutional vocabulary             |
| 🛡️ Guardião da LGPD  | Master all LGPD/data privacy terms                     |
| 📋 Contratualista     | Complete Contracts module                              |
| 👨‍⚖️ Processualista  | Master all procedural terms                            |
| 🔥 Dedicado           | 30-day streak                                          |
| 🇧🇷 Brasileiro       | Complete all modules                                   |
| 💬 Fluente            | 50 AI conversation sessions                            |
| 📖 Dicionário Vivo    | Learn 500+ terms                                       |
| ⚡ Relâmpago           | Complete 10 lessons in one day                         |
| 🏛️ Conhecedor do PJe  | Complete Legal Tech module                             |

### Spaced Repetition Algorithm

Use SM-2 variant:
- New cards: Show 3 times on day 1
- Correct → next interval: 1d, 3d, 7d, 14d, 30d, 90d
- Incorrect → reset to 1d interval
- "Hard" → halve current interval
- Cards tagged by category and difficulty tier

---

## 📱 APP SCREENS & FEATURES

### Core Screens
1. **Home / Dashboard** — Daily goal, streak, module progress, recommended lesson
2. **Modules** — Learning path organized by domain (Sistema Jurídico, LGPD, Contratos, etc.)
3. **Vocabulary Trainer** — Flashcard system with spaced repetition
4. **AI Conversation** — Roleplay scenarios with Claude API
5. **Document Lab** — Real Brazilian legal document snippets with annotation
6. **Court Explorer** — Interactive court hierarchy diagram
7. **Profile** — Stats, achievements, streak, XP history
8. **Settings** — Language (interface), notifications, daily goal

### Practice Scenarios (Static / Pre-scripted)
1. Client meeting about LGPD compliance
2. Contract negotiation (Contrato de Prestação de Serviços)
3. Court filing preparation (PJe)
4. Team standup with Brazilian legal ops
5. Explaining a court decision (Acórdão) to a non-lawyer
6. Discussing labor compliance (CLT/FGTS)
7. Due diligence meeting for M&A in Brazil
8. Data breach incident response (LGPD Art. 48)

> **Note:** No AI/LLM integration. All conversations are pre-scripted
> branching dialogue trees with multiple-choice responses.

### Document Lab Content
- Sample Ementa from STF/STJ
- LGPD compliance checklist in Portuguese
- Standard contract clauses (confidentiality, forum, penalty)
- PJe filing screen walkthrough
- Labor court reclamação trabalhista template
- Power of Attorney (Procuração) model

---

## 🏗️ MVP ROADMAP

### Phase 1 — Content Foundation (Weeks 1-4)
- [ ] Curate 500+ vocabulary items across all 11 categories
- [ ] Write 50 example sentences per category with translations
- [ ] Create court hierarchy data model
- [ ] Design spaced repetition database schema
- [ ] Write 8 AI conversation scenario prompts

### Phase 2 — Core App (Weeks 5-8)
- [ ] Set up Expo + React Native project
- [ ] Implement auth (Supabase)
- [ ] Build flashcard trainer with SM-2
- [ ] Build AI conversation partner (Claude API)
- [ ] Implement XP/streak/achievement system
- [ ] Create module/lesson flow

### Phase 3 — Beta (Weeks 9-10)
- [ ] Internal beta with legal engineering team
- [ ] Collect feedback on vocabulary accuracy and relevance
- [ ] A/B test gamification mechanics
- [ ] Performance optimization

### Phase 4 — Launch (Weeks 11-12)
- [ ] Deploy web (Vercel PWA)
- [ ] Submit iOS + Android builds (EAS)
- [ ] LGPD compliance audit for the app itself
- [ ] Monitoring + analytics setup

---

## 🔧 DEVELOPMENT CONVENTIONS

### Code Style
- TypeScript strict mode
- ESLint + Prettier
- Component naming: PascalCase
- File naming: kebab-case
- State management: Zustand
- Styling: NativeWind (Tailwind for React Native)

### Project Structure
```
src/
├── app/                  # Expo Router screens
├── components/           # Reusable UI components
│   ├── flashcard/
│   ├── chat/
│   ├── court-explorer/
│   └── common/
├── lib/                  # Business logic
│   ├── api/              # Supabase + Claude API clients
│   ├── spaced-repetition/# SM-2 algorithm
│   ├── gamification/     # XP, streaks, achievements
│   └── content/          # Vocabulary data + lessons
├── hooks/                # Custom React hooks
├── stores/               # Zustand stores
├── types/                # TypeScript types
└── constants/            # App constants, colors, config
```

### Database Schema (Supabase)

**users** — id, email, display_name, xp, streak_count, streak_last_date, level, created_at
**vocabulary_items** — id, term_pt, translation_en, example_pt, example_en, category, difficulty, module_id
**user_vocabulary** — user_id, vocab_id, ease_factor, interval_days, next_review, repetitions, last_reviewed
**modules** — id, title_pt, title_en, description, icon, color, order, is_locked
**lessons** — id, module_id, title, type (flashcard|conversation|document), content_json, order
**user_progress** — user_id, lesson_id, completed, score, completed_at
**achievements** — id, name, description, icon, criteria_json
**user_achievements** — user_id, achievement_id, unlocked_at
**chat_sessions** — id, user_id, scenario_id, messages_json, duration_seconds, xp_earned, created_at

---

## 📌 KEY NOTES FOR DEVELOPMENT

1. **Cultural context is critical** — Don't just teach words, teach HOW they're used.
   "Doutor(a)" is used for any lawyer/judge, not just PhDs.
   "Desembargador(a)" vs "Ministro(a)" vs "Juiz(a)" — correct title matters.

2. **PJe is essential** — Every legal engineer will use the electronic filing system.
   The app should simulate PJe interface elements and vocabulary.

3. **LGPD is the #1 priority module** — The company's expansion requires immediate
   LGPD competency. This module should be the most comprehensive.

4. **Brazilian Portuguese specifics:**
   - Use Brazilian spelling (not European Portuguese)
   - Include common informal legal jargon ("dar entrada", "correr prazo", "baixar os autos")
   - Audio pronunciation is important — hire native Brazilian voice talent

5. **Court numbering matters** — CNJ unified numbering:
   Format: NNNNNNN-DD.AAAA.J.TR.OOOO
   (7 digits - 2 check - 4 year - 1 justice branch - 2 court - 4 origin)

6. **Regional differences** — São Paulo (TJ-SP) has the largest caseload in the world.
   Minas Gerais just got its own TRF-6 in 2022. Rio has specific legal culture.

7. **The app will be deployed for Turkey (TR market)** — hosted in AWS eu-central-1 (Frankfurt),
   UI language support for Turkish, KVKK considerations for TR users.
   LGPD content is educational (teaching Brazilian law), not a compliance requirement for the app itself.
```