### Test Plan for Migrated Java Project
#### Unit Test Inventory
* **AuthController**
	+ `getUsers()`: assert return type is List<User>, not empty
	+ `getUser(email, password)`: assert return type is ResponseEntity, status code 200 or 401
	+ `getProfile(email)`: assert return type is ResponseEntity, status code 200
* **CorsConfig**
	+ `corsFilter()`: assert CorsFilter instance is created, configured correctly
* **UserService**
	+ `getUsers()`: assert return type is List<User>, not empty
	+ `getUser(email, password)`: assert return type is User, or throws IllegalStateException
	+ `getUserByEmail(email)`: assert return type is User

#### Automated Test Plan
* **Integration Tests**
	+ Test API endpoints: `/api/v1/user/all`, `/api/v1/user/get`, `/api/v1/user/profile`
	+ Verify CORS configuration: test requests from allowed origins
* **API Checks**
	+ Test HTTP methods: GET, POST, PUT, DELETE
	+ Verify response status codes: 200, 401, 404
* **Regression Suite**
	+ Run automated tests after code changes to ensure functionality is preserved

#### Manual Test Cases
1. **User Login**
	* Steps:
		1. Open browser, navigate to `http://localhost:3000`
		2. Enter valid email and password
		3. Click login button
	* Expected Result: User is logged in, redirected to profile page
2. **User Profile**
	* Steps:
		1. Open browser, navigate to `http://localhost:3000`
		2. Enter valid email
		3. Click profile button
	* Expected Result: User profile is displayed
3. **Invalid Login**
	* Steps:
		1. Open browser, navigate to `http://localhost:3000`
		2. Enter invalid email or password
		3. Click login button
	* Expected Result: Error message is displayed, user is not logged in

#### Version-Migration Focus
* **Tests Likely to Break**
	+ Tests using deprecated APIs or libraries
	+ Tests relying on specific dependency versions
	+ Tests using Spring Boot 1.x features (e.g. `@CrossOrigin` annotation)
* **Updated Dependencies**
	+ Spring Boot 2.x
	+ Java 11 or later
	+ Updated versions of libraries (e.g. Spring Security, Jackson)