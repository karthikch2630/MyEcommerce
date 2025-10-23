class APIFunctionality {
  constructor(query, queryStr = {}) {
    this.query = query;         // Mongoose query
    this.queryStr = queryStr;   // req.query from client
  }

  // 1️⃣ Search by keyword (name field)
  search() {
    if (this.queryStr.keyword) {
      const keyword = {
        name: { $regex: this.queryStr.keyword, $options: "i" }
      };
      this.query = this.query.find(keyword);
    }
    return this;
  }

  // 2️⃣ Filter by any field (category, price, etc.)
  filter() {
    const queryCopy = { ...this.queryStr };
    const removeFields = ["keyword", "page", "limit", "sort"];
    removeFields.forEach(field => delete queryCopy[field]);

    // Advanced filtering: gte, lte, gt, lt
    let queryStr = JSON.stringify(queryCopy);
    queryStr = queryStr.replace(
      /\b(gt|gte|lt|lte)\b/g,
      match => `$${match}`
    );

    this.query = this.query.find(JSON.parse(queryStr));
    return this;
  }

  // 3️⃣ Pagination
  paginate(resultsPerPage = 10) {
    const page = Number(this.queryStr.page) || 1;
    const limit = Number(this.queryStr.limit) || resultsPerPage;
    const skip = limit * (page - 1);

    this.query = this.query.limit(limit).skip(skip);
    return this;
  }

  // 4️⃣ Sorting
  sort() {
    if (this.queryStr.sort) {
      // Example: ?sort=price or ?sort=-price (descending)
      const sortBy = this.queryStr.sort.split(",").join(" ");
      this.query = this.query.sort(sortBy);
    } else {
      this.query = this.query.sort("-createdAt"); // default sort newest first
    }
    return this;
  }
}

export default APIFunctionality;
