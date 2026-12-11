import certificationManifest from "../../../content/certifications/hackerrank-sql-intermediate/certification.json";
import domains from "../../../content/certifications/hackerrank-sql-intermediate/domains.json";
import practiceQuestions from "../../../content/certifications/hackerrank-sql-intermediate/questions-practice.json";
import subqueryQuestions from "../../../content/certifications/hackerrank-sql-intermediate/questions-subqueries.json";
import groupingUnionQuestions from "../../../content/certifications/hackerrank-sql-intermediate/questions-grouping-unions.json";
import joinObjectQuestions from "../../../content/certifications/hackerrank-sql-intermediate/questions-joins-objects.json";
import { validateCertification } from "../validateCertification.js";

const certification = validateCertification({
  ...certificationManifest,
  domains,
  questions: [
    ...practiceQuestions,
    ...subqueryQuestions,
    ...groupingUnionQuestions,
    ...joinObjectQuestions,
  ],
});

export default certification;
