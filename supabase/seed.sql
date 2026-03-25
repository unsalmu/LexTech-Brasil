-- ============================================================
-- LexTech Brasil — Seed Data
-- ============================================================

-- ─── Modules ─────────────────────────────────────────────────────────────────
INSERT INTO public.modules (id, title_pt, title_en, description, icon, color, sort_order, is_locked, unlock_level) VALUES
  ('lgpd',      'LGPD & Privacidade',    'LGPD & Data Privacy',  'Lei Geral de Proteção de Dados', '🛡️', '#8E44AD', 1,  FALSE, 1),
  ('processo',  'Processo Civil',        'Civil Procedure',       'Procedimentos e termos processuais', '⚖️', '#1B4F72', 2,  TRUE, 2),
  ('recursos',  'Recursos',              'Appeals',               'Sistema recursal brasileiro', '📋', '#2980B9', 3,  TRUE, 3),
  ('contratos', 'Contratos',             'Contracts',             'Direito contratual e cláusulas', '📝', '#27AE60', 4,  TRUE, 3),
  ('trabalho',  'Direito do Trabalho',   'Labor Law',             'CLT, FGTS e relações de trabalho', '👷', '#E67E22', 5,  TRUE, 4),
  ('legal_tech','Legal Tech & PJe',      'Legal Tech & PJe',      'Sistemas eletrônicos judiciais', '🏛️', '#16A085', 6,  TRUE, 4),
  ('partes',    'Partes e Sujeitos',     'Parties & Actors',      'Quem é quem no processo judicial', '👨‍⚖️', '#2C3E50', 7,  TRUE, 5),
  ('tipos_acao','Tipos de Ação',         'Types of Action',       'MS, HC, Ação Civil Pública e mais', '📁', '#C0392B', 8,  TRUE, 5),
  ('execucao',  'Execução',              'Enforcement',           'Penhora, leilão e cumprimento', '🔨', '#7F8C8D', 9,  TRUE, 6),
  ('tutelas',   'Tutelas Urgentes',      'Urgent Measures',       'Liminares e medidas cautelares', '⚡', '#8E44AD', 10, TRUE, 6),
  ('latin',     'Expressões Latinas',    'Latin Expressions',     'Latim no direito brasileiro', '🏛️', '#6C3483', 11, TRUE, 7)
ON CONFLICT (id) DO NOTHING;

-- ─── Achievements ─────────────────────────────────────────────────────────────
INSERT INTO public.achievements (id, name, description, icon, criteria_json) VALUES
  ('first_xp',          'Primeiro Passo',    'Earn your first XP',                    '⭐', '{"type":"xp_total","value":1}'),
  ('streak_7',          'Comprometido',      '7-day study streak',                    '🔥', '{"type":"streak_days","value":7}'),
  ('streak_30',         'Dedicado',          '30-day study streak',                   '🔥', '{"type":"streak_days","value":30}'),
  ('first_hundred',     'Centenário',        'Learn 100 terms',                       '💯', '{"type":"vocab_count","value":100}'),
  ('dicionario_vivo',   'Dicionário Vivo',   'Learn 500 terms',                       '📖', '{"type":"vocab_count","value":500}'),
  ('lgpd_guardian',     'Guardião da LGPD',  'Complete the LGPD module',              '🛡️', '{"type":"module_complete","value":1,"module_id":"lgpd"}'),
  ('processualista',    'Processualista',    'Complete the Processo module',          '👨‍⚖️','{"type":"module_complete","value":1,"module_id":"processo"}'),
  ('contratualista',    'Contratualista',    'Complete the Contracts module',         '📋', '{"type":"module_complete","value":1,"module_id":"contratos"}'),
  ('pje_master',        'Conhecedor do PJe', 'Complete the Legal Tech module',        '🏛️', '{"type":"module_complete","value":1,"module_id":"legal_tech"}'),
  ('fluente',           'Fluente',           'Complete 50 conversation sessions',     '💬', '{"type":"session_count","value":50}'),
  ('brasileiro',        'Brasileiro',        'Complete all modules',                  '🇧🇷','{"type":"module_complete","value":11}')
ON CONFLICT (id) DO NOTHING;

-- ─── LGPD Vocabulary Items ────────────────────────────────────────────────────
INSERT INTO public.vocabulary_items (term_pt, translation_en, example_pt, example_en, category, difficulty, module_id) VALUES

-- LGPD Core Terms
('LGPD', 'General Data Protection Law', 'A LGPD entrou em vigor em setembro de 2020.', 'The LGPD came into force in September 2020.', 'lgpd', 'easy', 'lgpd'),
('ANPD', 'National Data Protection Authority', 'A ANPD é responsável por fiscalizar o cumprimento da LGPD.', 'The ANPD is responsible for enforcing LGPD compliance.', 'lgpd', 'easy', 'lgpd'),
('Dados Pessoais', 'Personal Data', 'Nome, CPF e endereço são dados pessoais.', 'Name, CPF, and address are personal data.', 'lgpd', 'easy', 'lgpd'),
('Dados Pessoais Sensíveis', 'Sensitive Personal Data', 'Dados de saúde e biométricos são dados pessoais sensíveis.', 'Health and biometric data are sensitive personal data.', 'lgpd', 'medium', 'lgpd'),
('Titular dos Dados', 'Data Subject', 'O titular dos dados tem direito de acessar suas informações.', 'The data subject has the right to access their information.', 'lgpd', 'medium', 'lgpd'),
('Controlador', 'Data Controller', 'O controlador decide como os dados são tratados.', 'The controller decides how data is processed.', 'lgpd', 'medium', 'lgpd'),
('Operador', 'Data Processor', 'O operador trata os dados em nome do controlador.', 'The processor handles data on behalf of the controller.', 'lgpd', 'medium', 'lgpd'),
('Encarregado', 'Data Protection Officer (DPO)', 'O encarregado é o canal de comunicação com a ANPD.', 'The DPO is the communication channel with the ANPD.', 'lgpd', 'medium', 'lgpd'),
('Tratamento de Dados', 'Data Processing', 'Coleta, uso e compartilhamento são formas de tratamento de dados.', 'Collection, use, and sharing are forms of data processing.', 'lgpd', 'easy', 'lgpd'),
('Consentimento', 'Consent', 'O consentimento deve ser livre, informado e inequívoco.', 'Consent must be free, informed, and unambiguous.', 'lgpd', 'medium', 'lgpd'),
('Legítimo Interesse', 'Legitimate Interest', 'O legítimo interesse é uma base legal para o tratamento de dados.', 'Legitimate interest is a legal basis for data processing.', 'lgpd', 'hard', 'lgpd'),
('Base Legal', 'Legal Basis', 'Todo tratamento de dados precisa de uma base legal.', 'Every data processing activity needs a legal basis.', 'lgpd', 'medium', 'lgpd'),
('Finalidade', 'Purpose', 'Os dados só podem ser usados para a finalidade informada.', 'Data can only be used for the stated purpose.', 'lgpd', 'medium', 'lgpd'),
('Necessidade', 'Necessity', 'O princípio da necessidade limita o tratamento ao mínimo necessário.', 'The necessity principle limits processing to the minimum required.', 'lgpd', 'hard', 'lgpd'),
('Anonimização', 'Anonymization', 'Após a anonimização, os dados não são mais pessoais.', 'After anonymization, the data is no longer personal.', 'lgpd', 'medium', 'lgpd'),
('Pseudonimização', 'Pseudonymization', 'A pseudonimização reduz o risco mas não elimina a personalidade dos dados.', 'Pseudonymization reduces risk but does not eliminate the personal nature of data.', 'lgpd', 'hard', 'lgpd'),
('Relatório de Impacto', 'Data Protection Impact Assessment (DPIA)', 'O RIPD é obrigatório para tratamento de dados sensíveis.', 'The DPIA is mandatory for processing sensitive data.', 'lgpd', 'hard', 'lgpd'),
('RIPD', 'Data Protection Impact Report', 'A empresa elaborou o RIPD antes de lançar o produto.', 'The company prepared the DPIA before launching the product.', 'lgpd', 'hard', 'lgpd'),
('Incidente de Segurança', 'Security Incident / Data Breach', 'O incidente de segurança deve ser reportado à ANPD em 72 horas.', 'The security incident must be reported to the ANPD within 72 hours.', 'lgpd', 'medium', 'lgpd'),
('Transferência Internacional de Dados', 'International Data Transfer', 'A transferência internacional de dados exige garantias adequadas.', 'International data transfers require adequate safeguards.', 'lgpd', 'hard', 'lgpd'),
('Cláusulas Contratuais Padrão', 'Standard Contractual Clauses (SCCs)', 'As SCCs são usadas para transferências internacionais de dados.', 'SCCs are used for international data transfers.', 'lgpd', 'hard', 'lgpd'),
('Portabilidade de Dados', 'Data Portability', 'O titular tem direito à portabilidade dos seus dados.', 'The data subject has the right to data portability.', 'lgpd', 'medium', 'lgpd'),
('Direito de Acesso', 'Right of Access', 'O titular pode solicitar acesso aos seus dados a qualquer momento.', 'The data subject may request access to their data at any time.', 'lgpd', 'easy', 'lgpd'),
('Direito ao Esquecimento', 'Right to Erasure', 'O titular pode pedir a exclusão dos seus dados pessoais.', 'The data subject may request deletion of their personal data.', 'lgpd', 'medium', 'lgpd'),
('Segurança da Informação', 'Information Security', 'A empresa deve adotar medidas técnicas de segurança da informação.', 'The company must adopt technical information security measures.', 'lgpd', 'medium', 'lgpd'),

-- Processo vocabulary
('Processo', 'Lawsuit / Legal Case', 'O processo tramita na 3ª Vara Cível de São Paulo.', 'The case is pending at the 3rd Civil Court of São Paulo.', 'processo', 'easy', 'processo'),
('Ação', 'Legal Action / Lawsuit', 'O autor propôs uma ação de indenização.', 'The plaintiff filed a damages action.', 'processo', 'easy', 'processo'),
('Petição Inicial', 'Initial Petition / Complaint', 'A petição inicial foi protocolada no PJe.', 'The initial petition was filed in the PJe system.', 'processo', 'medium', 'processo'),
('Contestação', 'Answer / Defense', 'O réu apresentou contestação no prazo de 15 dias.', 'The defendant filed an answer within 15 days.', 'processo', 'medium', 'processo'),
('Citação', 'Service of Process', 'A citação foi realizada por oficial de justiça.', 'Service of process was carried out by a court officer.', 'processo', 'medium', 'processo'),
('Intimação', 'Notice / Notification', 'A intimação foi publicada no Diário da Justiça Eletrônico.', 'The notice was published in the Electronic Justice Gazette.', 'processo', 'medium', 'processo'),
('Sentença', 'Judgment', 'O juiz proferiu sentença julgando o pedido procedente.', 'The judge issued a judgment granting the claim.', 'processo', 'easy', 'processo'),
('Acórdão', 'Appellate Decision', 'O acórdão foi publicado no DJe em 15 de março.', 'The appellate decision was published in the DJe on March 15th.', 'processo', 'medium', 'processo'),
('Trânsito em Julgado', 'Res Judicata / Final and Unappealable Judgment', 'Após o trânsito em julgado, não cabe mais recurso.', 'After res judicata, no further appeal is possible.', 'processo', 'hard', 'processo'),
('Prazo', 'Deadline / Time Limit', 'O prazo para recurso é de 15 dias úteis.', 'The deadline for appeal is 15 business days.', 'processo', 'easy', 'processo'),
('Preclusão', 'Preclusion', 'Houve preclusão do direito de recorrer.', 'The right to appeal was precluded.', 'processo', 'hard', 'processo'),
('Prescrição', 'Statute of Limitations', 'O direito prescreveu em três anos.', 'The right was extinguished by the three-year statute of limitations.', 'processo', 'medium', 'processo'),
('Autos', 'Case File / Record', 'O advogado teve vista dos autos por 5 dias.', 'The attorney had access to the case file for 5 days.', 'processo', 'medium', 'processo'),
('Despacho', 'Procedural Order', 'O juiz exarou despacho solicitando documentos.', 'The judge issued a procedural order requesting documents.', 'processo', 'medium', 'processo'),
('Distribuição', 'Case Assignment', 'Após a distribuição, o processo foi enviado ao Juiz X.', 'After case assignment, the proceeding was sent to Judge X.', 'processo', 'medium', 'processo'),

-- Recursos vocabulary
('Recurso', 'Appeal', 'A parte interpôs recurso contra a sentença.', 'The party filed an appeal against the judgment.', 'recursos', 'easy', 'recursos'),
('Apelação', 'Appeal (from 1st instance)', 'A apelação foi interposta no prazo legal.', 'The appeal was filed within the legal deadline.', 'recursos', 'easy', 'recursos'),
('Agravo de Instrumento', 'Interlocutory Appeal', 'O agravo de instrumento foi provido para conceder a liminar.', 'The interlocutory appeal was granted to issue the preliminary order.', 'recursos', 'hard', 'recursos'),
('Embargos de Declaração', 'Clarification Appeal', 'Os embargos de declaração foram opostos para sanar omissão.', 'The clarification appeal was filed to remedy an omission.', 'recursos', 'medium', 'recursos'),
('Recurso Especial', 'Special Appeal (to STJ)', 'O REsp foi interposto por violação à lei federal.', 'The Special Appeal was filed due to violation of federal law.', 'recursos', 'hard', 'recursos'),
('Recurso Extraordinário', 'Extraordinary Appeal (to STF)', 'O RE tratou de matéria constitucional.', 'The Extraordinary Appeal addressed a constitutional matter.', 'recursos', 'hard', 'recursos'),
('Repercussão Geral', 'General Repercussion', 'O STF reconheceu a repercussão geral da matéria.', 'The STF recognized the general repercussion of the matter.', 'recursos', 'hard', 'recursos'),
('Prequestionamento', 'Prior Consideration', 'A falta de prequestionamento impede o conhecimento do recurso.', 'The lack of prior consideration prevents the appeal from being heard.', 'recursos', 'hard', 'recursos'),
('Efeito Suspensivo', 'Suspensive Effect', 'O recurso foi recebido sem efeito suspensivo.', 'The appeal was received without suspensive effect.', 'recursos', 'medium', 'recursos'),
('Efeito Devolutivo', 'Devolutive Effect', 'Todo recurso tem efeito devolutivo.', 'Every appeal has devolutive effect.', 'recursos', 'medium', 'recursos'),
('Recurso de Revista', 'Review Appeal (to TST)', 'O RR foi interposto por divergência jurisprudencial.', 'The Review Appeal was filed due to jurisprudential divergence.', 'recursos', 'hard', 'recursos'),

-- Contratos vocabulary
('Contrato', 'Contract', 'O contrato foi assinado digitalmente pelas partes.', 'The contract was digitally signed by the parties.', 'contratos', 'easy', 'contratos'),
('Cláusula Contratual', 'Contractual Clause', 'A cláusula de confidencialidade é essencial.', 'The confidentiality clause is essential.', 'contratos', 'easy', 'contratos'),
('Cláusula de Confidencialidade', 'Non-Disclosure Clause', 'A cláusula de confidencialidade proíbe divulgação de informações.', 'The NDA clause prohibits disclosure of information.', 'contratos', 'medium', 'contratos'),
('Cláusula Penal', 'Penalty Clause', 'A cláusula penal prevê multa de 20% sobre o valor do contrato.', 'The penalty clause provides for a 20% fine on the contract value.', 'contratos', 'medium', 'contratos'),
('Distrato', 'Contract Termination Agreement', 'As partes assinaram o distrato encerrando o contrato.', 'The parties signed the distrato terminating the contract.', 'contratos', 'medium', 'contratos'),
('Aditivo Contratual', 'Contract Amendment / Addendum', 'O aditivo prorrogou o contrato por mais 12 meses.', 'The addendum extended the contract by another 12 months.', 'contratos', 'medium', 'contratos'),
('Responsabilidade Civil', 'Civil Liability', 'A empresa tem responsabilidade civil pelos danos causados.', 'The company has civil liability for the damages caused.', 'contratos', 'medium', 'contratos'),
('Danos Morais', 'Moral Damages / Pain and Suffering', 'O juiz condenou a empresa ao pagamento de danos morais.', 'The judge ordered the company to pay moral damages.', 'contratos', 'medium', 'contratos'),
('Danos Materiais', 'Material / Compensatory Damages', 'Os danos materiais foram comprovados por nota fiscal.', 'Material damages were proven by invoice.', 'contratos', 'medium', 'contratos'),
('Pessoa Jurídica', 'Legal Entity / Corporation', 'A empresa é uma pessoa jurídica de direito privado.', 'The company is a private-law legal entity.', 'contratos', 'easy', 'contratos'),
('Pessoa Física', 'Natural Person / Individual', 'O contrato foi assinado pela pessoa física.', 'The contract was signed by the individual.', 'contratos', 'easy', 'contratos'),
('CNPJ', 'Corporate Tax ID', 'O CNPJ da empresa é obrigatório no contrato.', 'The company''s CNPJ is required in the contract.', 'contratos', 'easy', 'contratos'),
('CPF', 'Individual Tax ID', 'O CPF é o número de identificação fiscal da pessoa física.', 'The CPF is the individual tax identification number.', 'contratos', 'easy', 'contratos'),

-- Trabalho (Labor Law) vocabulary
('CLT', 'Consolidation of Labor Laws', 'A CLT regula as relações de trabalho no Brasil.', 'The CLT regulates labor relations in Brazil.', 'trabalho', 'easy', 'trabalho'),
('Empregado', 'Employee', 'O empregado tem direito a férias remuneradas.', 'The employee is entitled to paid vacation.', 'trabalho', 'easy', 'trabalho'),
('Empregador', 'Employer', 'O empregador é responsável pelo recolhimento do FGTS.', 'The employer is responsible for FGTS contributions.', 'trabalho', 'easy', 'trabalho'),
('Vínculo Empregatício', 'Employment Relationship', 'Reconheceu-se o vínculo empregatício retroativo a 2019.', 'The employment relationship was recognized retroactively to 2019.', 'trabalho', 'medium', 'trabalho'),
('FGTS', 'Severance Indemnity Fund', 'O FGTS corresponde a 8% do salário mensal do empregado.', 'The FGTS corresponds to 8% of the employee''s monthly salary.', 'trabalho', 'medium', 'trabalho'),
('Justa Causa', 'Just Cause (for termination)', 'O empregado foi demitido por justa causa por abandono de emprego.', 'The employee was dismissed for just cause due to job abandonment.', 'trabalho', 'medium', 'trabalho'),
('Rescisão', 'Termination / Severance', 'A rescisão contratual foi homologada no sindicato.', 'The contract termination was ratified at the union.', 'trabalho', 'medium', 'trabalho'),
('Aviso Prévio', 'Prior Notice (for termination)', 'O empregado cumpriu o aviso prévio de 30 dias.', 'The employee served the 30-day prior notice period.', 'trabalho', 'medium', 'trabalho'),
('Hora Extra', 'Overtime', 'As horas extras devem ser pagas com adicional de 50%.', 'Overtime must be paid with a 50% premium.', 'trabalho', 'easy', 'trabalho'),
('Insalubridade', 'Unhealthy Work Conditions Premium', 'O adicional de insalubridade é de 10%, 20% ou 40% do salário mínimo.', 'The unhealthy work premium is 10%, 20%, or 40% of the minimum wage.', 'trabalho', 'hard', 'trabalho'),
('Convenção Coletiva', 'Collective Bargaining Agreement', 'A convenção coletiva fixou o piso salarial da categoria.', 'The collective bargaining agreement set the minimum wage for the category.', 'trabalho', 'hard', 'trabalho'),
('Sindicato', 'Trade Union / Labor Union', 'O sindicato representa os trabalhadores nas negociações.', 'The union represents workers in negotiations.', 'trabalho', 'easy', 'trabalho'),
('Reclamação Trabalhista', 'Labor Claim', 'A reclamação trabalhista foi ajuizada na Vara do Trabalho.', 'The labor claim was filed at the Labor Court.', 'trabalho', 'medium', 'trabalho'),

-- Legal Tech vocabulary
('PJe', 'Electronic Judicial Process', 'A petição foi protocolada pelo PJe.', 'The petition was filed through the PJe system.', 'legal_tech', 'easy', 'legal_tech'),
('CNJ', 'National Council of Justice', 'O CNJ emitiu resolução regulamentando o PJe.', 'The CNJ issued a resolution regulating the PJe.', 'legal_tech', 'easy', 'legal_tech'),
('Certificado Digital', 'Digital Certificate (ICP-Brasil)', 'O advogado usou seu certificado digital para assinar a petição.', 'The attorney used their digital certificate to sign the petition.', 'legal_tech', 'medium', 'legal_tech'),
('Assinatura Eletrônica', 'Electronic Signature', 'O contrato foi assinado com assinatura eletrônica válida.', 'The contract was signed with a valid electronic signature.', 'legal_tech', 'medium', 'legal_tech'),
('DJe', 'Electronic Justice Gazette', 'A publicação foi feita no DJe de ontem.', 'The publication was made in yesterday''s Electronic Justice Gazette.', 'legal_tech', 'medium', 'legal_tech'),
('Jurimetria', 'Jurimetrics / Legal Analytics', 'A jurimetria permite prever o resultado de ações similares.', 'Legal analytics allows predicting the outcome of similar cases.', 'legal_tech', 'hard', 'legal_tech'),
('Jurisprudência', 'Case Law / Jurisprudence', 'A jurisprudência do STJ é pacífica sobre o tema.', 'The STJ''s case law is settled on this topic.', 'legal_tech', 'easy', 'legal_tech'),
('Súmula Vinculante', 'Binding Precedent (STF)', 'A Súmula Vinculante 37 trata de remuneração de servidores.', 'Binding Precedent 37 addresses civil servant remuneration.', 'legal_tech', 'hard', 'legal_tech'),
('OAB', 'Brazilian Bar Association', 'O advogado deve estar inscrito na OAB para atuar.', 'The attorney must be registered with the OAB to practice.', 'legal_tech', 'easy', 'legal_tech'),
('Gov.br', 'Brazilian Government Digital Identity', 'O acesso ao PJe é feito pelo Gov.br.', 'PJe access is done through Gov.br.', 'legal_tech', 'easy', 'legal_tech'),

-- Partes (Parties & Actors)
('Autor', 'Plaintiff', 'O autor pediu a condenação do réu ao pagamento de danos.', 'The plaintiff requested the defendant be ordered to pay damages.', 'partes', 'easy', 'partes'),
('Réu', 'Defendant', 'O réu apresentou contestação negando os fatos.', 'The defendant filed an answer denying the facts.', 'partes', 'easy', 'partes'),
('Recorrente', 'Appellant', 'O recorrente interpôs apelação contra a sentença.', 'The appellant filed an appeal against the judgment.', 'partes', 'medium', 'partes'),
('Recorrido', 'Appellee / Respondent', 'O recorrido apresentou contrarrazões ao recurso.', 'The appellee filed a cross-brief in response to the appeal.', 'partes', 'medium', 'partes'),
('Juiz de Direito', 'Trial Court Judge', 'O juiz de direito proferiu sentença em primeira instância.', 'The trial court judge issued a judgment at first instance.', 'partes', 'easy', 'partes'),
('Desembargador', 'Appellate Judge', 'O desembargador foi o relator do acórdão.', 'The appellate judge was the reporting judge of the decision.', 'partes', 'medium', 'partes'),
('Ministro', 'Supreme Court Justice', 'O Ministro relatou o recurso extraordinário.', 'The Justice was the reporting judge of the extraordinary appeal.', 'partes', 'medium', 'partes'),
('Relator', 'Reporting Judge', 'O relator pediu vista dos autos.', 'The reporting judge requested access to the case file.', 'partes', 'medium', 'partes'),
('Procurador', 'Prosecutor / Government Attorney', 'O procurador do estado apresentou manifestação.', 'The state attorney submitted a statement.', 'partes', 'medium', 'partes'),
('Advogado', 'Attorney / Lawyer', 'O advogado sustentou oralmente perante o tribunal.', 'The attorney made oral arguments before the court.', 'partes', 'easy', 'partes'),
('Defensor Público', 'Public Defender', 'O defensor público patrocinou a causa gratuitamente.', 'The public defender represented the case free of charge.', 'partes', 'medium', 'partes'),
('Perito', 'Expert Witness', 'O perito elaborou laudo técnico sobre os danos.', 'The expert witness prepared a technical report on the damages.', 'partes', 'medium', 'partes'),

-- Tipos de Ação (Types of Action)
('Mandado de Segurança', 'Writ of Mandamus', 'O mandado de segurança foi impetrado contra ato ilegal.', 'The writ of mandamus was filed against an illegal act.', 'tipos_acao', 'medium', 'tipos_acao'),
('Habeas Corpus', 'Habeas Corpus', 'O habeas corpus foi concedido para evitar a prisão.', 'The habeas corpus was granted to prevent imprisonment.', 'tipos_acao', 'easy', 'tipos_acao'),
('Ação Civil Pública', 'Public Civil Action', 'O MP propôs ação civil pública por dano ambiental.', 'The Public Prosecutor filed a public civil action for environmental damage.', 'tipos_acao', 'medium', 'tipos_acao'),
('Ação Rescisória', 'Action to Rescind Final Judgment', 'A ação rescisória foi ajuizada dentro do prazo bienal.', 'The rescissory action was filed within the two-year deadline.', 'tipos_acao', 'hard', 'tipos_acao'),
('Execução Fiscal', 'Tax Enforcement', 'A Fazenda Pública ajuizou execução fiscal para cobrar os tributos.', 'The Public Treasury filed a tax enforcement action to collect taxes.', 'tipos_acao', 'hard', 'tipos_acao'),
('Dissídio Coletivo', 'Collective Labor Dispute', 'O sindicato ajuizou dissídio coletivo perante o TRT.', 'The union filed a collective labor dispute before the TRT.', 'tipos_acao', 'hard', 'tipos_acao'),
('Ação de Indenização', 'Damages Action', 'A ação de indenização busca reparação pelos prejuízos.', 'The damages action seeks compensation for losses.', 'tipos_acao', 'easy', 'tipos_acao'),
('Ação Popular', 'Popular Action', 'Qualquer cidadão pode propor ação popular.', 'Any citizen can file a popular action.', 'tipos_acao', 'medium', 'tipos_acao'),

-- Execução (Enforcement)
('Execução', 'Enforcement / Execution', 'A fase de execução começa após o trânsito em julgado.', 'The enforcement phase begins after the judgment is final.', 'execucao', 'easy', 'execucao'),
('Penhora', 'Seizure / Attachment of Assets', 'O juiz determinou a penhora de bens do devedor.', 'The judge ordered the seizure of the debtor''s assets.', 'execucao', 'medium', 'execucao'),
('Leilão', 'Public Auction', 'O imóvel penhorado será vendido em leilão judicial.', 'The seized property will be sold at a judicial auction.', 'execucao', 'medium', 'execucao'),
('Precatório', 'Government Payment Order', 'O Estado pagará o precatório conforme ordem cronológica.', 'The State will pay the government order in chronological order.', 'execucao', 'hard', 'execucao'),
('Cumprimento de Sentença', 'Sentence Enforcement', 'O credor requereu o cumprimento de sentença.', 'The creditor requested sentence enforcement.', 'execucao', 'medium', 'execucao'),
('Liquidação', 'Liquidation / Calculation of Damages', 'A liquidação da sentença foi feita por arbitramento.', 'The quantification of damages was done by expert assessment.', 'execucao', 'hard', 'execucao'),
('Alvará', 'Court Authorization', 'O alvará judicial autorizou o saque dos valores.', 'The court authorization allowed the withdrawal of funds.', 'execucao', 'medium', 'execucao'),

-- Tutelas Urgentes (Urgent Measures)
('Tutela de Urgência', 'Emergency Injunction', 'A tutela de urgência foi concedida para suspender o ato.', 'The emergency injunction was granted to suspend the act.', 'tutelas', 'medium', 'tutelas'),
('Tutela Antecipada', 'Preliminary Injunction', 'A tutela antecipada foi deferida para assegurar o direito.', 'The preliminary injunction was granted to secure the right.', 'tutelas', 'medium', 'tutelas'),
('Tutela Cautelar', 'Precautionary Measure', 'A tutela cautelar visa preservar o estado das coisas.', 'The precautionary measure aims to preserve the status quo.', 'tutelas', 'medium', 'tutelas'),
('Liminar', 'Preliminary / Temporary Order', 'O juiz deferiu a liminar inaudita altera pars.', 'The judge granted the preliminary order without hearing the other side.', 'tutelas', 'medium', 'tutelas'),
('Fumus Boni Juris', 'Appearance of Good Right', 'O fumus boni juris foi demonstrado pela documentação.', 'The appearance of good right was demonstrated by the documentation.', 'tutelas', 'hard', 'tutelas'),
('Periculum in Mora', 'Danger in Delay', 'O periculum in mora justifica a concessão da liminar.', 'The danger in delay justifies granting the preliminary order.', 'tutelas', 'hard', 'tutelas'),

-- Latin Expressions
('Ad causam', 'Relating to the case (legitimidade ad causam)', 'O autor tem legitimidade ad causam para propor a ação.', 'The plaintiff has standing to bring the action.', 'latin', 'hard', 'latin'),
('Prima facie', 'At first sight', 'Prima facie, o pedido parece procedente.', 'At first sight, the claim appears to be valid.', 'latin', 'medium', 'latin'),
('Erga omnes', 'Against all / binding on everyone', 'A decisão do STF tem eficácia erga omnes.', 'The STF decision has erga omnes effect.', 'latin', 'hard', 'latin'),
('Inter partes', 'Between the parties only', 'A sentença produz efeitos inter partes.', 'The judgment produces effects inter partes.', 'latin', 'hard', 'latin'),
('In dubio pro reo', 'In doubt, favor the defendant', 'Aplicou-se o princípio in dubio pro reo.', 'The in dubio pro reo principle was applied.', 'latin', 'medium', 'latin'),
('Ex officio', 'On the court''s own initiative', 'O juiz reconheceu a prescrição ex officio.', 'The judge recognized the statute of limitations ex officio.', 'latin', 'medium', 'latin'),
('Mutatis mutandis', 'With necessary changes', 'O mesmo princípio aplica-se, mutatis mutandis, ao caso concreto.', 'The same principle applies, mutatis mutandis, to the specific case.', 'latin', 'hard', 'latin'),
('Reformatio in pejus', 'Worsening the appellant''s situation on appeal', 'É vedada a reformatio in pejus no processo penal.', 'Reformatio in pejus is prohibited in criminal proceedings.', 'latin', 'hard', 'latin'),
('Habeas data', 'Right to access one''s own records', 'O habeas data garante o acesso a informações pessoais.', 'Habeas data guarantees access to personal information.', 'latin', 'medium', 'latin'),
('Jus postulandi', 'Right to petition without a lawyer (labor court)', 'Na Justiça do Trabalho, o jus postulandi permite atuação sem advogado.', 'In Labor Court, jus postulandi allows parties to act without an attorney.', 'latin', 'hard', 'latin');
