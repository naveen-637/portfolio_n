import {profile} from "./portfolio";
export type Platform = {name:string;url:string;icon:string;description:string;color:string};
export const heroPortrait={src:"/media/hero-naveenkumar.webp",width:468,height:468};
export const codingProfiles:Platform[]=[
{name:"LeetCode",url:profile.leetcode,icon:"leetcode",description:"Algorithms and data structures",color:"#FFA116"},
{name:"SkillRack",url:profile.skillrack,icon:"skillrack.png",description:"Programming practice and problem solving",color:"#5366A0"},
{name:"CodeChef",url:"https://www.codechef.com/users/naveenkumar_",icon:"codechef",description:"Competitive programming practice",color:"#5B4638"},
{name:"Codeforces",url:"https://codeforces.com/profile/naveen63",icon:"codeforces",description:"Algorithmic challenges and contests",color:"#1F8ACB"},
{name:"HackerRank",url:"https://www.hackerrank.com/profile/naveen_63",icon:"hackerrank",description:"Coding challenges and technical skills",color:"#008B53"},
{name:"GitHub",url:profile.github,icon:"github",description:"Projects and open-source development",color:"#1B2330"}];
export const socialProfiles=[
["LinkedIn",profile.linkedin,"linkedin"],["Instagram","https://www.instagram.com/naveen6__/","instagram"],["X","https://x.com/Navnkumar_","x"]] as const;
export const quickLinks=[["Projects","/#work"],["All projects","/projects/"],["Skills","/#skills"],["Coding profiles","/#coding"],["Certifications","/certifications/"],["Achievements","/achievements/"],["Résumé","/resume/"],["Contact","/#contact"]] as const;
export const architectures:Record<string,{label:string;description:string}[]>={
"notes-to-mind-map":[{label:"Study document",description:"Input notes or study material."},{label:"Python / Colab",description:"Document processing workflow in Google Colab."},{label:"NLP",description:"Identify key concepts."},{label:"Mind map",description:"Arrange concepts into a visual summary."}],
"healthcare-platform":[{label:"Role-based portal",description:"Doctor and patient workflows."},{label:"Spring Boot REST",description:"REST endpoints implement application operations."},{label:"Spring Security / JWT",description:"Checks JSON Web Tokens."},{label:"JPA / Hibernate",description:"Connect application data to PostgreSQL."},{label:"PostgreSQL",description:"Database used by the documented platform."}],
"exportready":[{label:"Tariff & shipping data",description:"Inputs for cost and market comparisons."},{label:"Pandas",description:"Organises tariff and shipping information."},{label:"Regression",description:"Estimates costs."},{label:"Decision workspace",description:"Market recommendations, compliance checklists and cost comparisons."}]};
