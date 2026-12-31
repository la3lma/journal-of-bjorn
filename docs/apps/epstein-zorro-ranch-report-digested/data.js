const crimes = [
['C01','Sexual abuse at Zorro Ranch','New Mexico, 1994–2010','Survivors described sexual assaults, including rape, and sexual contact with minors. The report identifies at least nine people who described trafficking or abuse at the ranch.','Commission finding. The report discusses potential state charges for conduct in 1996–2012.','6, 107–127, 135–136'],
['C02','Sex trafficking and grooming','New Mexico and other locations','Recruitment, travel, promises of education or work, payments and threats facilitated sexual exploitation. Some victims faced pressure to recruit others.','Commission finding. New Mexico enacted its trafficking law in 2008.','6–8, 102–107, 135–136'],
['C03','Procuring a minor and soliciting prostitution','Florida, 2008 plea','Two Florida felony offenses, procuring a person under 18 for prostitution and soliciting prostitution.','Epstein pleaded guilty to both offenses.','137'],
['C04','Sex trafficking of minors and conspiracy','New York and Palm Beach, 2002–2005','A federal indictment alleged recruitment and cash payments to minors for sexual acts and for recruiting others.','2019 indictment. Epstein died before trial. The indictment covered these two locations.','175–176'],
['C05','Sex trafficking and related offenses','Federal trial, 2021','The prosecution presented evidence of recruiting and grooming minors, arranging travel and participating in sexual abuse.','Maxwell was convicted on five counts and sentenced to 20 years.','63, 295'],
['C06','Trafficking to a public official','New Mexico, date uncertain','Virginia Giuffre testified that she was sent to New Mexico for sex with Bill Richardson.','Disputed allegation. The commission could not resolve whether they met.','127, 230–233'],
['C07','Child sexual abuse reported by one woman','Zorro Ranch, dates unknown','A woman reported abuse as a young child and named multiple people. The three guest names come from the same account.','Single account summarized by the commission. No corroboration given for these named allegations.','128'],
['C08','Alleged topless photos of a child','Zorro Ranch, date unknown','A woman reported that two men photographed her topless at age 10. She separately alleged rape by Epstein at 19.','Single account. The report gives no specific criminal charge for the photographs.','128'],
['C09','Abuse by a female assistant','Zorro Ranch, 2004','Jane Doe 2 described sexual assault by an assistant and a subsequent assault by Epstein.','Civil complaint. The assistant is unnamed.','110–113'],
['C10','Sexual abuse of a minor alleged in civil court','Location unspecified in this account','Giuffre alleged sexual abuse while she was a minor in her lawsuit against Prince Andrew.','Civil case settled. The report does not place this alleged abuse at the ranch.','127'],
['C11','Sexualized massages and alleged abuse','Epstein properties and aircraft','Survivors described sexualized massages. The report also records allegations about assistants and associates.','Mixed evidence. The report does not assign every incident a location.','68–69, 82–84, 102–103'],
['C12','Trafficking alleged against a psychiatrist','Location unspecified','A survivor alleged that a psychiatrist trafficked her and that Epstein sent young women to him as patients.','Brief summary of a lawsuit.','85'],
['C13','Sexual assault alleged against an investor','Location unspecified','A woman introduced by Epstein reportedly accused the investor of sexual assault.','Brief account based on published reporting.','43'],
['C14','Sexual demand during a massage','Paris, date unspecified','Teala Davies described a demand to remove her shirt during a massage arranged by Epstein. She refused.','FBI interview. The report describes the encounter without a criminal charge.','123'],
['C15','Broad trafficking and abuse account','Location of named conduct unclear','A woman reported trafficking, abuse and experimentation. Her account names several people without specifying what each did.','The report gives no individual act or corroboration for the additional names.','129'],
['C16','Financial facilitation and concealment','Multiple jurisdictions','Civil complaints allege that corporate structures, cash withdrawals and representations to banks helped facilitate or conceal trafficking.','Civil allegations. A class settlement authorized up to $35 million.','64–65, 303–304, 321'],
['C17','Banking support for Epstein’s operations','Multiple jurisdictions, 2008 onward','The report describes delayed suspicious-transaction reporting and decisions to retain Epstein as a client after his conviction.','Senate investigation and bank records. Individual criminal liability remains unresolved.','293–294, 303–304'],
['C18','Possible firearms possession by a felon','New Mexico, after 2008','Emails, policies and inventories indicate that Epstein directed storage and maintenance of weapons after his felony conviction.','Possible federal and state violations. The commission describes the record as thin.','155–163'],
['C19','State land lease and appraisal violations','New Mexico, 1994–2019','The state land office identified lease violations and questioned the independence of appraisals.','Administrative findings and lease cancellation. No criminal verdict cited.','296'],
['C20','Alleged tax fraud and asset concealment','U.S. Virgin Islands and related entities','The territorial government alleged misrepresentations to obtain tax benefits and transfers designed to shield assets from claimants.','Civil allegations. The government settled with the trust for $105 million.','305–310'],
['C21','Alleged nonconsensual medical procedures','Zorro Ranch, dates uncertain','Several people described suspected procedures. The report discusses Epstein’s stated reproductive ambitions.','Accounts and reports of conversations. The commission found no evidence that a plan to impregnate women at the ranch went beyond discussion.','117–120, 128–129, 264, 272'],
['C22','Other abuse and trafficking accounts','Florida, New York, Virgin Islands, Albuquerque and elsewhere','Survivors described sexual coercion, assaults and recruitment outside the ranch.','Firsthand accounts and civil filings. Locations and evidence vary by incident.','68, 108–109, 113–114, 118–129']
].map(([id,name,place,detail,status,source])=>({id,name,place,detail,status,source}))
const people = [
['P01','Jeffrey Epstein','Principal offender','The commission found a pattern of trafficking and sexual abuse. The Florida plea and the federal indictment covered distinct conduct.','6–8, 137, 175–176'],
['P02','Ghislaine Maxwell','Associate and convicted trafficker','Managed staff, properties and travel. Survivors described recruiting, grooming and direct abuse.','63, 102–103, 115–116'],
['P03','Bill Richardson','Former New Mexico governor','Campaign donations, frequent meetings and five flights. The commission found an apparent conflict of interest. He denied Giuffre’s allegation.','82, 127, 226–247'],
['P04','Gary King','Former New Mexico attorney general','Campaign contributions and an Epstein-linked charter. The commission found no evidence he influenced the registration decision.','128, 248–259'],
['P05','Bill Clinton','Former U.S. president','One flight to or from New Mexico. Bryant reported briefly meeting him in South Africa. One separate allegation appears on p. 128.','82, 86, 117, 128'],
['P06','Leslie Wexner','Businessman and former client','Granted Epstein financial power of attorney in 1991. A separate allegation appears on p. 128.','42–43, 128'],
['P07','John Goodman','Name in a survivor’s account','A woman alleged childhood sexual abuse. The report gives no occupation or other identifying details for this name and offers no corroborating evidence for the claim.','128'],
['P08','Prince Andrew','Andrew Mountbatten-Windsor','Former staff described seeing him at the ranch. Giuffre’s separate civil case settled.','88–89, 127'],
['P09','Nadia Marcinkova','Also known as Nadia Marcinko','Associate and occasional staff member. The report says she cooperated with federal authorities.','68–69'],
['P10','Sarah Kellen','Personal assistant','Survivors alleged facilitation. She also reported being repeatedly raped and threatened by Epstein.','67–68, 102'],
['P11','Lesley Groff','Executive assistant','Scheduled massages and travel. She denied knowing about abuse or minors. Survivors disputed parts of her testimony.','67, 123'],
['P12','Emmy Tayler','Also listed as Emmy Taylor','Maxwell’s former assistant. The report distinguishes separate allegations and a publisher’s correction.','82–83'],
['P13','Eva Dubin','Former partner of Epstein','A witness alleged participation in sexualized group massages. Dubin denied it.','84'],
['P14','Henry Jarecki','Psychiatrist','A survivor’s lawsuit is summarized in the guest table.','85'],
['P15','Leon Black','Investor and former client','Paid Epstein $170 million from 2011 to 2017. The report separately mentions a sexual assault allegation.','43, 88'],
['P16','Harvey Weinstein','Film producer','Named in Teala Davies’s account of an encounter in Paris.','123'],
['P17','Sean Combs','Called P Diddy in the report','Named in one broad account that gives no individual act.','129'],
['P18','Hugh Hefner','Publisher','Named in the same broad account as Combs.','129'],
['P19','Brice Gordon','Ranch co-manager','Described hiring massage therapists and handling firearms. The commission was unable to depose him.','72, 103, 132–134, 157–159'],
['P20','Karen Gordon','Ranch co-manager','The report describes the Gordons collectively in its account of recruitment. The commission was unable to depose her.','72–73, 103, 105–106'],
['P21','Darren Indyke','Attorney and estate co-executor','Civil suits alleged financial facilitation. He denied knowledge of abuse or trafficking.','64, 303–304, 321'],
['P22','Richard Kahn','Accountant and estate co-executor','Civil suits alleged financial facilitation. He denied knowledge of wrongdoing.','64–65, 303–304, 321'],
['P23','Janusz Banasiak','Palm Beach house manager','Described paying women after massages.','69'],
['P24','Cecile de Jongh','Virgin Islands office manager','A civil filing described assistance with visas and work licenses.','66'],
['P25','Jes Staley','JPMorgan executive','Emails, visits and a decision to retain Epstein as a client feature in the banking discussion.','304'],
['P26','Stephen Cutler','JPMorgan executive','Named in a due diligence record about retaining Epstein.','304'],
['P27','Harry Beller','Accountant','Processed financial transactions and notarized a land appraisal.','66, 296, 303'],
['P28','Don King','Member of the family that sold the ranch','Signed appraisal documents for state lease renewals.','247, 296'],
['P29','Larry Visoski','Chief pilot and witness','Described staff and recruitment arrangements. A storage proposal referred to his garage.','65–66, 133, 158–159'],
['P30','Tamra Walker','House manager in a survivor’s account','A survivor described arrangements for massage work. The report notes different spellings on invoices, so a separate public profile could not be verified.','124'],
['P31','Adriana Ross','Named in the 2008 agreement','The report names her among four people covered by the Florida non-prosecution agreement. It describes no individual abuse act by her.','68'],
['P32','Deb Haaland','Political candidate and witness','Passenger on a campaign charter. She said she learned of the Epstein connection later. The commission found no related donations to her campaign.','258–262'],
['P33','Hector Balderas','Former New Mexico attorney general','Halted evidence gathering after a federal request about witness interviews. The commission criticized the decision.','198–202'],
['P34','Donald Trump','Public figure','The report describes Epstein’s boasts, a reported introduction and Giuffre’s employment at Mar-a-Lago when Maxwell recruited her.','114, 118, 126'],
['P35','Woody Allen','Film director','Travel, correspondence and employee accounts document a ranch visit.','82, 88, 99–100'],
['P36','Soon-Yi Previn','Guest','Travel and correspondence document a visit with Allen.','82, 99–100'],
['P37','Noam Chomsky','Scholar','The report describes a dinner at the ranch and correspondence with Epstein.','100–101'],
['P38','Valeria Chomsky','Guest','Reported attending one ranch dinner with her husband.','100–101'],
['P39','Martin Nowak','Academic','The report describes scientific contacts, introductions and a ranch dinner.','92–93, 272'],
['P40','Marvin Minsky','Academic','The report notes research funding and contacts with Epstein.','85, 272'],
['P41','Jean-Luc Brunel','Modeling agent','The report discusses his introduction of Marcinkova to Epstein and a photograph at the ranch.','68, 123, 158'],
['P42','Karyna Shuliak','Dentist and Epstein associate','The report discusses dental licensing and equipment. It gives no evidence that she performed nonconsensual procedures.','264–267'],
['P43','Annie Farmer','Survivor and trial witness','Testified about her experience at the ranch at age 16.','115–116, 173'],
['P44','Virginia Roberts Giuffre','Survivor and civil witness','Provided testimony, court filings and a memoir.','125–127'],
['P45','Teala Davies','Survivor and witness','Reported abuse in New Mexico and other locations to federal investigators.','121–123'],
['P46','Chauntae Davies','Survivor and witness','Described repeated abuse at the ranch in interviews.','118–121'],
['P47','Rachel Benavidez','Survivor and witness','Described ranch abuse in an FBI interview and public reporting.','123–125'],
['P48','Juliette Bryant','Survivor and witness','Described trafficking and abuse in public interviews.','117–118'],
['P49','Johanna Sjoberg','Civil witness','Her deposition describes a massage involving Tayler and Epstein.','82'],
['P50','Danielle Bensky','Survivor and civil plaintiff','Joined a civil action alleging financial facilitation of abuse.','321'],
['P51','Jane Doe 1','Survivor and trial witness','Testified about abuse in Florida and New Mexico.','107–109'],
['P52','Jane Doe 2','Survivor and civil plaintiff','Described abuse at the ranch by Epstein and an assistant.','110–113'],
['P53','Jane Doe 3','Survivor and civil plaintiff','Described coercion in multiple locations and joined a civil action against the estate’s executors.','113–114, 321'],
['P54','Unnamed assistant','Person described by Jane Doe 2','The report gives a description and no name.','111'],
['P55','Raúl Torrez','New Mexico attorney general','The state brought civil claims against the estate’s executors.','303–304'],
['P56','Bruce King','Former New Mexico governor','He and his brothers sold the land that became Zorro Ranch.','247'],
['P57','Greg Solano','Former Santa Fe County sheriff','Received a campaign contribution. The report found no evidence of a role in the registration decision.','263'],
['P58','Jim Baca','Candidate for state land commissioner','Reported receiving a campaign contribution by mail.','263'],
['P59','Peter Thiel','Business figure','The report groups several people whose records indicate plans or confirmed stays. It does not specify which applies here.','88'],
['P60','Reid Hoffman','Business figure','Listed among people with plans or confirmed stays. The report does not specify which applies here.','88'],
['P61','Jack Horner','Paleontologist','Correspondence documents a fossil-hunting visit in 2012. The commission gives no evidence that he participated in abuse.','94–95, 269'],
['P62','Daniel Hillis','Computer scientist','The report describes invitations and possible photographic evidence. It could not confirm a visit.','90–91'],
['P63','Joshua Cooper Ramo','Consultant','The report describes multiple meetings and correspondence with Epstein.','89–91'],
['P64','Kevin Spacey','Actor','Bryant described a brief meeting in South Africa.','117'],
['P65','Chris Tucker','Actor','Bryant described a brief meeting in South Africa.','117'],
['P66','Alan Dershowitz','Mentioned in passenger notes','A passenger description refers to a flight with him. The entry gives no allegation of abuse.','87'],
['P67','Justin Nelson','Banker','Sought Epstein’s help with business involving Leon Black after the bank ended its client relationship.','304'],
['P68','Naomi Judd','Guest reported by an employee','A former employee recalled seeing her and her doctor at the ranch.','88'],
['P69','Michael Bay','Guest reported by an employee','A former employee recalled seeing him at the ranch.','88']
].map(([id,name,role,note,source])=>({id,name,role,note,source}))
const links=[]
function add(person,crime,relation,strength,type,detail,limit,source){
  links.push({person,crime,relation,strength,type,detail,limit,source})
}
const direct='Direct allegation', indirect='Indirect involvement', context='Context only', witness='Witness or survivor'
const high='Strong', medium='Moderate', low='Limited', none='No culpability alleged'
const noVerdict='The report cites no verdict on this specific allegation.'
const shared='The same account names Clinton, Wexner and Goodman. The report gives no independent corroboration for this allegation.'
add('P01','C01','Commission finding',high,'Trial testimony, FBI interviews and civil filings','Jane Doe 1 testified to abuse at the ranch. Benavidez and the Davies sisters separately described assaults.','The commission found a pattern. No New Mexico conviction is cited.','107–109, 118–125, 135')
add('P02','C01','Commission finding',high,'Trial testimony and civil deposition','Annie Farmer testified to sexual touching at age 16. Giuffre separately described abuse by Maxwell at the ranch.','Maxwell’s federal conviction relied in part on New Mexico testimony.','115–116, 127, 295')
add('P01','C02','Commission finding',high,'Flight logs, testimony and interviews','Survivors described recruitment, travel to the ranch, money, pressure and threats. The commission found a trafficking pattern.','Travel records support movements. The accounts describe exploitation.','6–8, 102–107')
add('P02','C02','Commission finding',high,'Trial testimony, travel and witness accounts','The commission describes Maxwell recruiting and grooming minors, arranging travel and soliciting referrals.','The New Mexico trafficking statute dates to 2008.','63, 102–103, 125, 136')
add('P01','C03','Convicted',high,'Guilty plea and sentence','Epstein pleaded guilty to procuring a minor for prostitution and soliciting prostitution in Florida.','The plea covered the Florida offenses.','137')
add('P01','C04',direct,high,'Federal indictment and survivor accounts','The indictment described recruitment of minors and cash payments for sexual acts and referrals.','The charges went untried. The indictment excluded New Mexico.','175–176, 294–295')
add('P02','C05','Convicted',high,'Criminal trial and conviction','A jury convicted Maxwell on five counts. Two accusers testified about trafficking and abuse in New Mexico.','The conviction was affirmed on appeal.','63, 295')
for(const p of ['P01','P02']) add(p,'C06',direct,medium,'Giuffre’s sworn deposition','Giuffre named Epstein and Maxwell as the people who sent her to New Mexico for sex with Richardson.','The date is uncertain. Richardson denied meeting her.','127, 230–233')
add('P03','C06','Alleged recipient',medium,'Sworn deposition, denial and separate travel records','Giuffre identified Richardson in civil testimony. Records establish his association with Epstein.','Richardson denied ever meeting her. The commission could not establish whether they met.','127, 230–233, 247')
for(const p of ['P05','P06','P07']) add(p,'C07',direct,low,'Single reported account','A woman alleged that this person sexually abused her at the ranch when she was a young child.',shared,'128')
for(const p of ['P01','P04']) add(p,'C08',direct,low,'Single reported account','A woman alleged that Epstein and King photographed her topless at age 10.','The report cites no supporting photographs or additional witnesses. Her separate rape allegation named Epstein alone.','128')
add('P01','C01',direct,low,'Single reported account','The woman who described the photographs also reported rape by Epstein at age 19.','This rating applies to this specific account.','128')
add('P54','C09',direct,medium,'Civil complaint','Jane Doe 2 described an assistant sexually assaulting her when she was 15.','The report does not identify the assistant.','110–112')
add('P01','C09',direct,medium,'Civil complaint and survivor photograph','Jane Doe 2 described a separate assault by Epstein during the same visit.','The photograph illustrates her appearance at the time. It does not depict the assault.','111–113')
add('P08','C10',direct,medium,'Civil complaint and settlement','Giuffre alleged sexual abuse as a minor in her 2021 lawsuit.','The settlement did not establish liability. The report gives no ranch location for this claim.','127')
add('P09','C11',direct,medium,'Victim accounts cited in note 179','Some victims alleged Marcinkova brought them to Epstein and sometimes participated in abuse.','The report cites six file references without specifying a ranch incident. It also notes cooperation with prosecutors.','68–69')
add('P12','C11',direct,medium,'Survivor allegations and civil deposition','The report mentions allegations involving properties and a plane. Sjoberg separately described a massage involving Tayler and Epstein.','A publisher retracted a different 2005 allegation. Sjoberg’s account describes a massage.','82–83')
add('P13','C11',direct,medium,'Trial witness account','A witness alleged Dubin participated in sexualized group massages with Epstein and Maxwell.','Dubin denied the allegation. No ranch location is given.','84')
add('P14','C12',direct,low,'Guest table summary of lawsuit','A survivor alleged Jarecki trafficked her and that Epstein sent young women to him as patients.','The report offers no incident details, corroboration or outcome here.','85')
add('P01','C12',indirect,low,'Guest table summary of lawsuit','The survivor alleged Epstein sent young women to Jarecki as patients.',noVerdict,'85')
add('P15','C13',direct,low,'Published reporting cited by commission','The report says a woman introduced to Black by Epstein accused Black of sexual assault.','The report gives no date, location or independent corroboration.','43')
add('P01','C13',context,none,'Published reporting','Epstein introduced Black to young women, including the reported accuser.','The report does not say Epstein participated in the alleged assault.','43')
add('P16','C14',direct,medium,'FBI interview','Davies reported that Weinstein demanded she remove her shirt, became angry when she refused and asked for someone else.','The account describes a demand and refusal.','123')
add('P01','C14',indirect,medium,'FBI interview','Davies said Epstein directed her to give Weinstein a massage at his Paris apartment.','The account gives no evidence that Epstein directed the demand to undress.','123')
for(const p of ['P17','P18']) add(p,'C15','Named without a specific act',low,'Single reported account','A woman described herself as a survivor of several people and named this person.','The report specifies neither an individual act nor a location for this person.','129')
add('P10','C02',indirect,medium,'Civil complaints and survivor accounts','Survivors alleged Kellen recruited underage girls, facilitated abuse and paid victims afterward.','Kellen also reported abuse and threats by Epstein. The Florida agreement granted immunity.','67–68, 102')
add('P11','C02',indirect,medium,'Congressional testimony and survivor accounts','Groff acknowledged scheduling massages almost daily. Survivors said she asked about age and appearance.','Groff denied knowing about minors or abuse. The evidence for scheduling is stronger than for knowledge.','67')
add('P11','C22',indirect,medium,'FBI interview','Davies reported that Groff handled education payments and commercial flights. Davies said abuse resumed when she returned.','The account does not establish Groff knew about the abuse.','123')
add('P09','C02',indirect,medium,'Travel records and survivor accounts','The report describes logistics for ranch visits and allegations that Marcinkova brought victims to Epstein.','Travel records alone do not establish what she knew or did on a given visit.','68–69')
add('P19','C02',indirect,high,'FBI interviews, pilot testimony and records','Gordon described hiring therapists. Visoski described recruitment. The commission says at least two therapists were abused.','Strong support for hiring. The report does not establish intent to facilitate abuse.','103, 132–134, 173–174')
add('P20','C02',indirect,medium,'Commission assessment and staff testimony','The report describes the Gordons collectively recruiting therapists and enforcing restricted access.','The report gives less individual detail for Karen than for Brice. Knowledge of abuse remains unresolved.','103, 105–106')
add('P23','C22',indirect,high,'Sworn deposition','Banasiak testified that he opened the door for women giving massages and paid them afterward.','Strong support for the payments. His testimony does not establish knowledge of abuse.','69')
add('P24','C02',indirect,low,'Civil complaint','A Virgin Islands lawsuit alleged that de Jongh sought student visas and work licenses for young women connected to Epstein.','The report gives no individual finding of knowing facilitation.','66')
add('P30','C01',context,none,'FBI interview and shipping records','Benavidez said Walker offered to arrange massage appointments directly.','The account does not allege Walker knew about or took part in abuse.','124')
add('P01','C22','Commission finding',high,'Multiple firsthand accounts and court filings','Kellen, the Davies sisters, Giuffre and other survivors described abuse outside New Mexico.','Specific locations and allegations vary by survivor.','68, 108–109, 118–127')
add('P02','C22','Commission finding',high,'Trial testimony and survivor accounts','Survivors described Maxwell facilitating sexual acts and participating in abuse at other locations.','The federal conviction covers trafficking and related offenses.','63, 108–109, 113–114, 126')
for(const p of ['P21','P22']) add(p,'C16',indirect,medium,'Civil complaints, account records and congressional testimony','Survivors alleged that the executors structured accounts and cash withdrawals to support trafficking. New Mexico alleged concealment and facilitation.','Both denied knowledge of wrongdoing. The class settlement is not a criminal finding.','64–65, 303–304, 321')
add('P27','C16',context,none,'Financial records','Beller managed accounts and executed transfers for Epstein.','Processing payments alone does not establish knowing assistance with trafficking.','66, 303')
add('P25','C17',indirect,high,'Emails and bank due diligence review','The report cites a decision to retain Epstein as a banking client and personal correspondence suggesting familiarity with recruited women or girls.','Strong support for the banking decision. The emails do not establish participation in abuse.','304')
add('P26','C17',indirect,high,'Bank due diligence review','A 2011 review says Staley consulted Cutler before the bank kept Epstein as a client.','The record supports consultation. The report gives no finding of individual criminal liability.','304')
add('P01','C18',direct,medium,'Emails, inventory and staff instructions','Epstein directed firearms storage and upkeep after his felony conviction.','The report describes possible constructive possession and a thin record.','155–163')
add('P19','C18',indirect,high,'Email correspondence','Gordon proposed storage options and Epstein selected the garage option.','Evidence supports the proposal. The report does not assign Gordon a firearms offense.','157–159')
add('P29','C18',context,none,'Email from Gordon','Gordon said Visoski agreed to a proposed storage arrangement in his garage.','The report does not establish that the weapons were moved there.','158–159')
add('P20','C18',context,none,'Email correspondence','Karen Gordon asked whether to send the police serial numbers after the theft of firearms.','The email documents a question about reporting stolen guns.','162')
add('P01','C19','Administrative finding',high,'State land office records','The state identified inadequate grazing, overdue payments, access restrictions and appraisal problems.','Administrative violations led to cancellation of leases.','296')
add('P02','C19',indirect,high,'Signed appraisal affidavit','Maxwell certified herself as disinterested despite a personal and professional relationship with Epstein.','The commission questioned the certification. No perjury conviction is cited.','296')
add('P28','C19',indirect,high,'Appraisal records','Don King signed renewal appraisals after participating in the original lease assignment.','The report identifies a conflict concern, with no criminal finding.','247, 296')
add('P27','C19',context,none,'Notarized appraisal','Beller notarized Maxwell’s 1994 appraisal.','The notarial act alone does not establish knowledge of an inaccurate statement.','296')
add('P01','C20',direct,medium,'Government complaint and trust records','The government alleged that Epstein used companies and transfers to shield assets and obtain tax benefits.','Settlement resolved civil claims. The report does not cite a criminal conviction.','305–310')
add('P01','C21','Alleged facilitation',low,'Survivor accounts and reported conversations','The report discusses suspected procedures and Epstein’s reproductive ambitions.','The accounts do not establish who carried out a procedure. The commission found no evidence of implementation of the impregnation plan.','117–120, 128–129, 264, 272')
add('P67','C17',context,none,'Bank correspondence','Nelson sought help securing additional business with Black.','The emails document business outreach.','304')
add('P02','C22',direct,low,'Summary of reported accounts','A woman reported that Maxwell assaulted her in Albuquerque in 1999.','The report provides no corroboration for this specific account.','129')
add('P02','C11',direct,medium,'Trial witness account','A witness described sexualized group massages involving Maxwell, Epstein and Dubin.','Dubin denied participation. The report does not place this incident at the ranch.','84')
add('P01','C11',direct,medium,'Trial witness account','A witness described sexualized group massages involving Maxwell, Epstein and Dubin.','Dubin denied participation. The report does not place this incident at the ranch.','84')
add('P01','C11',direct,medium,'Civil deposition','Sjoberg described a massage involving Tayler and Epstein.','The deposition describes the encounter. The report summarizes separate allegations involving Tayler.','82–83')
add('P01','C02',indirect,medium,'Memoir and search warrant application','Giuffre wrote that Epstein offered some scientists sexual access to girls. A seized disc had a label referring to scientists.','The commission could not establish that a scientist received a trafficking victim.','269')
add('P02','C21',context,none,'Interview and reported conversations','Davies recalled conversations about reproductive plans.','She did not observe either Epstein or Maxwell acting on the plans.','120, 272')
add('P42','C21',context,none,'Licensing and correspondence','The report discusses dental training and equipment at Epstein properties.','It does not connect Shuliak to alleged nonconsensual procedures.','264–267')
add('P33','C02',context,none,'Deposition and correspondence','Balderas stopped active evidence gathering after a federal request about witness interviews.','The commission criticized investigative decisions. It did not allege participation in trafficking.','198–202')
add('P55','C16',context,none,'State civil complaint','The attorney general’s office brought a civil action against Indyke and Kahn.','Role as public official bringing the suit.','303–304')
const testimony=[
['P43','C01','Trial testimony','Farmer testified about Maxwell and Epstein at the ranch.','115–116'],
['P44','C01','Civil deposition','Giuffre described abuse by Maxwell at the ranch.','127'],
['P44','C06','Civil deposition','Giuffre identified Richardson as an alleged recipient.','127, 230'],
['P44','C10','Civil complaint','Giuffre brought the lawsuit against Prince Andrew.','127'],
['P45','C01','FBI interview','Davies described abuse in New Mexico and elsewhere.','122–123'],
['P45','C14','FBI interview','Davies gave the account of the Paris encounter.','123'],
['P46','C01','Interviews','Davies described repeated assaults at the ranch.','118–121'],
['P47','C01','FBI interview and public account','Benavidez described abuse while working at the ranch.','124–125'],
['P48','C02','Public interviews','Bryant described being trafficked by Epstein and taken to several properties.','117–118'],
['P48','C21','Public interview','Bryant described an experience she believed involved a medical procedure.','117–118'],
['P49','C11','Civil deposition','Sjoberg described a massage involving Tayler and Epstein.','82'],
['P50','C16','Civil complaint','Bensky joined a civil claim against Indyke and Kahn.','321'],
['P51','C01','Trial testimony','Jane Doe 1 testified about an assault by Epstein at the ranch.','107–109'],
['P52','C09','Civil complaint','Jane Doe 2 described separate assaults by an assistant and Epstein.','110–113'],
['P53','C22','Civil complaint','Jane Doe 3 described sexual coercion and threats.','113–114'],
['P53','C16','Civil complaint','Jane Doe 3 joined the civil claim against the estate’s executors.','321'],
['P10','C22','Congressional interview','Kellen reported repeated rape by Epstein and threats against her life.','68']
]
for(const [person,crime,type,detail,source] of testimony) add(person,crime,witness,none,type,detail,'This person provided an account or brought a claim. This link attributes no wrongdoing.',source)
const data={crimes,people,links}
