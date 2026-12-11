const previews = {
  "hackerrank-sql-basic-queries-select-filter-001": {
    columns: ["CITY_ID", "CITY_NAME", "COUNTRY_CODE", "POPULATION"],
    rows: [[12, "Hamilton", "CAN", "536917"], [18, "Winnipeg", "CAN", "749607"]],
  },
  "hackerrank-sql-basic-queries-projection-002": {
    columns: ["PRODUCT_NAME", "UNIT_PRICE"],
    rows: [["Database Design Basics", "$24.00"], ["Practical SQL", "$38.50"]],
  },
  "hackerrank-sql-basic-queries-distinct-003": {
    columns: ["DEPARTMENT_CODE"],
    rows: [["FIN"], ["OPS"], ["ENG"]],
  },
  "hackerrank-sql-basic-sorting-limit-004": {
    columns: ["ROUTE_ID", "ORIGIN", "DESTINATION", "DISTANCE_KM"],
    rows: [[41, "Lisbon", "Warsaw", "2760"], [18, "Denver", "Boston", "2843"], [7, "Seattle", "Miami", "4396"], [29, "Madrid", "Helsinki", "2938"], [13, "Toronto", "Vancouver", "3359"]],
  },
  "hackerrank-sql-basic-functions-count-005": {
    columns: ["OPEN_TICKET_COUNT"],
    rows: [["18"]],
  },
  "hackerrank-sql-basic-functions-average-by-region-006": {
    columns: ["REGION", "AVERAGE_PAID_AMOUNT"],
    rows: [["East", "$420.50"], ["North", "$351.25"], ["West", "$498.00"]],
  },
  "hackerrank-sql-basic-joins-inner-007": {
    columns: ["CUSTOMER_NAME", "ORDER_TOTAL"],
    rows: [["Avery Stone", "$82.50"], ["Jordan Lee", "$140.00"]],
  },
  "hackerrank-sql-basic-joins-left-008": {
    columns: ["TEAM_NAME", "PROJECT_TITLE"],
    rows: [["Platform", "Migration plan"], ["Research", "NULL"], ["Support", "Help-center refresh"]],
  },
  "hackerrank-sql-basic-queries-like-009": {
    columns: ["USER_ID", "DISPLAY_NAME", "EMAIL"],
    rows: [[4, "Sam Rivera", "sam@example.org"], [21, "Mina Park", "mina@example.org"]],
  },
  "hackerrank-sql-basic-queries-between-010": {
    columns: ["ITEM_NAME", "PRICE"],
    rows: [["Tomato soup", "$8.00"], ["Garden salad", "$11.50"], ["Grilled trout", "$15.00"]],
  },
  "hackerrank-sql-basic-queries-in-011": {
    columns: ["SHIPMENT_ID", "DESTINATION", "STATUS"],
    rows: [[101, "Porto", "PACKED"], [118, "Bergen", "IN_TRANSIT"]],
  },
  "hackerrank-sql-basic-queries-is-null-012": {
    columns: ["EMPLOYEE_NAME", "DEPARTMENT"],
    rows: [["Lila Chen", "Operations"], ["Owen Hart", "Support"]],
  },
  "hackerrank-sql-basic-queries-is-not-null-013": {
    columns: ["CONTACT_NAME", "PHONE"],
    rows: [["Priya Shah", "416-555-0148"], ["Mateo Ruiz", "512-555-0190"]],
  },
  "hackerrank-sql-basic-queries-not-equals-014": {
    columns: ["BOOKING_ID", "GUEST_NAME", "STATUS"],
    rows: [[7, "Elena Rossi", "CONFIRMED"], [9, "Noah Kim", "PENDING"]],
  },
  "hackerrank-sql-basic-queries-greater-than-015": {
    columns: ["NAME", "SALARY"],
    rows: [["Amira Cole", "78000"], ["Jules Park", "84500"]],
  },
  "hackerrank-sql-basic-queries-at-most-016": {
    columns: ["SKU", "ITEM_NAME", "QUANTITY"],
    rows: [["NB-12", "Notebook", "12"], ["PN-04", "Pen set", "5"]],
  },
  "hackerrank-sql-basic-queries-distinct-filter-017": {
    columns: ["CITY_NAME"],
    rows: [["Lisbon"], ["Porto"]],
  },
  "hackerrank-sql-basic-functions-sum-018": {
    columns: ["TOTAL_LIBRARY_AMOUNT"],
    rows: [["1260.00"]],
  },
  "hackerrank-sql-basic-functions-min-019": {
    columns: ["LOWEST_UNIT_COST"],
    rows: [["1.25"]],
  },
  "hackerrank-sql-basic-functions-max-020": {
    columns: ["HIGHEST_ALGEBRA_SCORE"],
    rows: [["98"]],
  },
  "hackerrank-sql-basic-functions-average-021": {
    columns: ["AVERAGE_DURATION"],
    rows: [["42.5"]],
  },
  "hackerrank-sql-basic-functions-sum-by-store-022": {
    columns: ["STORE_CODE", "TOTAL_SALES"],
    rows: [["NORTH", "1840.00"], ["WEST", "1510.50"]],
  },
  "hackerrank-sql-basic-functions-having-023": {
    columns: ["DEPARTMENT", "EMPLOYEE_COUNT"],
    rows: [["Support", "7"], ["Sales", "5"]],
  },
  "hackerrank-sql-basic-functions-count-by-priority-024": {
    columns: ["PRIORITY", "OPEN_COUNT"],
    rows: [["HIGH", "6"], ["LOW", "3"]],
  },
  "hackerrank-sql-basic-sorting-asc-025": {
    columns: ["PRODUCT_NAME", "UNIT_PRICE"],
    rows: [["Clip set", "$2.50"], ["Desk lamp", "$18.00"], ["Monitor", "$149.00"]],
  },
  "hackerrank-sql-basic-sorting-filter-026": {
    columns: ["EVENT_ID", "EVENT_NAME", "CITY", "EVENT_DATE"],
    rows: [[3, "Market morning", "Austin", "2026-03-02"], [8, "River concert", "Austin", "2026-04-11"]],
  },
  "hackerrank-sql-basic-sorting-limit-asc-027": {
    columns: ["HOTEL_ID", "HOTEL_NAME", "NIGHTLY_RATE"],
    rows: [[14, "Harbor Inn", "$79.00"], [6, "Cedar Lodge", "$88.00"], [21, "Metro Stay", "$95.00"]],
  },
  "hackerrank-sql-basic-sorting-desc-028": {
    columns: ["PLAYER_NAME", "POINTS"],
    rows: [["Rin Alvarez", "940"], ["Samir Patel", "875"], ["Ivy Brooks", "810"]],
  },
  "hackerrank-sql-basic-joins-inner-filter-029": {
    columns: ["EMPLOYEE_NAME", "DEPARTMENT_NAME"],
    rows: [["Hannah Cole", "Finance"], ["Victor Ng", "Finance"]],
  },
  "hackerrank-sql-basic-joins-left-filter-030": {
    columns: ["AUTHOR_NAME", "BOOK_TITLE"],
    rows: [["Mira Solis", "Northern Maps"], ["Joel Trent", "NULL"]],
  },
  "hackerrank-sql-basic-joins-right-031": {
    columns: ["COURSE_NAME", "STUDENT_NAME"],
    rows: [["Intro SQL", "Casey Moon"], ["Data Design", "NULL"]],
  },
  "hackerrank-sql-basic-joins-full-032": {
    columns: ["DRIVER_NAME", "PLATE_NUMBER"],
    rows: [["Alex Rowe", "KLM-204"], ["Dana Holt", "NULL"], ["NULL", "QWE-918"]],
  },
  "hackerrank-sql-basic-joins-group-count-033": {
    columns: ["CLINIC_NAME", "APPOINTMENT_COUNT"],
    rows: [["Riverside", "12"], ["Hillcrest", "8"]],
  },
  "hackerrank-sql-basic-joins-order-034": {
    columns: ["ARTIST_NAME", "ALBUM_TITLE"],
    rows: [["Asha Quinn", "Night Lines"], ["Benito Cruz", "Harbor Songs"]],
  },
  "hackerrank-sql-basic-joins-sum-035": {
    columns: ["REGION_NAME", "REGION_SALES"],
    rows: [["Coastal", "2460.00"], ["Prairie", "1985.50"]],
  },
  "hackerrank-sql-basic-dml-insert-036": {
    columns: ["MEMBER_ID", "MEMBER_NAME", "STATUS"],
    rows: [[14, "Nora Blake", "ACTIVE"]],
  },
  "hackerrank-sql-basic-dml-update-037": {
    columns: ["MEMBER_ID", "MEMBER_NAME", "STATUS"],
    rows: [[14, "Nora Blake", "INACTIVE"]],
  },
  "hackerrank-sql-basic-dml-delete-038": {
    columns: ["MEMBER_ID", "MEMBER_NAME", "STATUS"],
    rows: [["No remaining row for MEMBER_ID 14", "", ""]],
  },
  "hackerrank-sql-basic-ddl-create-039": {
    columns: ["ROOM_ID", "ROOM_NAME", "SEAT_COUNT"],
    rows: [["INTEGER", "VARCHAR(80)", "INTEGER"]],
  },
};

import { intermediatePreviews } from "./resultPreviewIntermediate.js";

export function getResultPreview(questionId) {
  return previews[questionId] ?? intermediatePreviews[questionId];
}
