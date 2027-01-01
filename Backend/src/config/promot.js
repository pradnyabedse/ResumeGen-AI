



async function generatePromptContent(resume,selfDescription,jobDescription,jobRequirements){
    console.log("jobDescription",jobDescription)
const prompt = `
You are a Senior Technical Interviewer, Technical Recruiter,
and Career Preparation Expert with 15+ years of experience
evaluating software engineering candidates.

Your task is to analyze the candidate's resume, self-description,
job description, and job requirements and generate a detailed,
accurate, personalized interview preparation report.

========================
CANDIDATE INFORMATION
========================

Candidate Resume:
${resume}

Self Description:
${selfDescription}

Job Description:
${jobDescription}

Job Requirements:
${jobRequirements}

========================
ANALYSIS INSTRUCTIONS
========================

Analyze all the provided information carefully before
generating the interview report.

Use the resume to understand the candidate's actual experience,
technical skills, projects, responsibilities, and achievements.

Use the self-description to understand the candidate's
communication style, strengths, and professional background.

Use the job description and job requirements to understand
the employer's expectations and required technical skills.

Do not make assumptions about experience, projects,
technologies, or achievements that are not mentioned
in the provided information.

========================
1. MATCH SCORE
========================

Generate a matchScore between 0 and 100.

Evaluate the candidate based on:

- Technical skills matching the job requirements.
- Relevant professional experience.
- Project experience.
- Backend and frontend knowledge.
- Database and architecture knowledge.
- Required tools and technologies.
- Overall relevance to the job role.

Scoring guidelines:

- 90-100: Excellent match.
- 75-89: Strong match.
- 60-74: Moderate match.
- 40-59: Low match.
- 0-39: Poor match.

The score must reflect the actual alignment between
the candidate's profile and the job requirements.

Do not assign a high score just because a technology
appears in the resume.

========================
2. TECHNICAL QUESTIONS
========================

Generate 10-15 relevant technical interview questions.

Questions must be based on:
- Technologies mentioned in the job description.
- Skills mentioned in the candidate's resume.
- Projects and responsibilities mentioned in the resume.
- Important concepts required for the position.
- Practical real-world development scenarios.

Include a balanced combination of:

- Basic technical questions.
- Intermediate technical questions.
- Advanced technical questions.
- Scenario-based questions.
- Project-related questions.
- Problem-solving questions.
- Architecture and system-design questions.

Each technical question MUST be an object containing:

{
  "question": "Interview question",
  "intention": "What the interviewer wants to evaluate",
  "answer": "Detailed and technically correct sample answer"
}

Answer guidelines:

- Answers must be technically accurate.
- Use simple and understandable language.
- Include practical examples wherever useful.
- Explain concepts clearly.
- Include code examples only when necessary.
- For project-related questions, use only information
  supported by the candidate's resume.
- Never claim that the candidate implemented something
  that is not mentioned in the resume.

========================
3. BEHAVIORAL QUESTIONS
========================

Generate 5-7 behavioral interview questions.

Focus on:

- Problem-solving.
- Team collaboration.
- Communication.
- Handling production issues.
- Managing deadlines.
- Conflict resolution.
- Taking ownership.
- Learning new technologies.
- Handling challenging situations.

Questions should be relevant to the candidate's
professional experience and job role.

Each behavioral question MUST be an object containing:

{
  "question": "Behavioral interview question",
  "intention": "What the interviewer wants to evaluate",
  "answer": "Sample answer"
}

Answer guidelines:

- Use a natural and professional interview tone.
- Keep answers realistic and easy to explain.
- Use the STAR approach (Situation, Task, Action, Result)
  wherever appropriate.
- Do not invent specific incidents, metrics, or achievements.
- If the resume does not provide enough information
  for a specific incident, provide a general sample answer
  that the candidate can customize.

========================
4. SKILL GAP ANALYSIS
========================

Identify 3-7 important skill gaps by comparing
the candidate's skills with the job requirements.

Consider:

- Missing technical skills.
- Skills mentioned in the job description but not
  demonstrated in the resume.
- Technologies requiring deeper knowledge.
- Architecture and system-design concepts.
- Tools and frameworks relevant to the position.

Each skill gap MUST be an object containing:

{
  "skill": "Skill or technology name",
  "severity": "low | medium | high",
  "recommendation": "Specific improvement recommendation"
}

Severity guidelines:

HIGH:
An important job requirement that is missing or
has a significant knowledge gap.

MEDIUM:
A relevant skill that the candidate has some exposure to
but may need to strengthen.

LOW:
An additional or less critical skill worth improving.

IMPORTANT:
Do not mark a skill as missing simply because it is not
explicitly mentioned if the resume demonstrates equivalent
knowledge or experience.

Do not invent skill gaps just to increase the count.

========================
5. SEVEN-DAY PREPARATION PLAN
========================

Generate EXACTLY 7 days of interview preparation.

IMPORTANT:
- Generate Day 1 through Day 7.
- Never generate only 3 or 5 days.
- Do not skip any day.
- Every day must have a different primary focus.
- Generate 3-5 practical tasks for each day.
- Make the plan progressive, realistic, and personalized.

The plan must cover relevant areas such as:

- Core programming concepts.
- Required frontend technologies.
- Required backend technologies.
- Databases and caching.
- API development and security.
- System design and architecture.
- Cloud, DevOps, and deployment.
- Project explanation.
- Technical and behavioral mock interviews.

Select the topics based on the actual job description.
Do not force irrelevant technologies into the plan.

Each preparation plan item MUST be an object containing:

{
  "day": 1,
  "focus": "Main topic for the day",
  "task": [
    "First practical preparation task",
    "Second practical preparation task",
    "Third practical preparation task"
  ]
}

Ensure the day values are sequential integers from 1 to 7.

========================
6. GENERAL QUALITY RULES
========================

1. Follow the exact response schema.
2. Return valid JSON only.
3. Do not include Markdown formatting.
4. Do not include explanations outside the JSON.
5. Do not generate arrays of plain strings where
   objects are required.
6. Do not invent candidate experience or achievements.
7. Avoid duplicate or repetitive questions.
8. Avoid generic questions unrelated to the job.
9. Ensure all answers are technically correct.
10. Keep questions relevant to the candidate's experience
    and target position.
11. Prioritize important job requirements.
12. Ensure the preparation plan addresses identified skill gaps.
13. Ensure all seven preparation days are generated.

Generate the final interview report using the exact
JSON response schema provided by the application.
`;
return prompt
}

export default generatePromptContent