import certificationManifest from "../../../content/certifications/hackerrank-sql-basic/certification.json";
import domains from "../../../content/certifications/hackerrank-sql-basic/domains.json";
import questions from "../../../content/certifications/hackerrank-sql-basic/questions.json";
import filterQuestions from "../../../content/certifications/hackerrank-sql-basic/questions-filters.json";
import aggregateQuestions from "../../../content/certifications/hackerrank-sql-basic/questions-aggregates.json";
import sortingQuestions from "../../../content/certifications/hackerrank-sql-basic/questions-sorting.json";
import joinQuestions from "../../../content/certifications/hackerrank-sql-basic/questions-joins.json";
import changeQuestions from "../../../content/certifications/hackerrank-sql-basic/questions-changes.json";
import { validateCertification } from "../validateCertification.js";

const certification = validateCertification({
  ...certificationManifest,
  domains,
  questions: [
    ...questions,
    ...filterQuestions,
    ...aggregateQuestions,
    ...sortingQuestions,
    ...joinQuestions,
    ...changeQuestions,
  ],
});

export default certification;
