import Navigation from '../components/Navigation'
import CodeBlock from '../components/CodeBlock'

export default function StructsPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-rust-100 rounded-xl mx-auto mb-4 flex items-center justify-center">
            <span className="text-rust-600 font-mono font-bold text-xl">{ }</span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Rust <span className="code-highlight">Structs</span>
          </h1>
          <p className="text-lg text-gray-600">
            Learn how to organize related data using Rust's struct types
          </p>
        </div>

        {/* Introduction */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">What are Structs?</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            Structs are custom data types that let you package together and name multiple related values. 
            Think of them as blueprints for creating objects that hold data in a structured way. 
            In Rust, there are three types of structs: named-field structs, tuple structs, and unit structs.
          </p>
        </section>

        {/* Basic Struct */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Named-Field Structs</h2>
          <p className="text-gray-700 mb-4">
            The most common type of struct uses named fields to store data:
          </p>
          
          <CodeBlock
            title="Basic Struct Definition"
            code={`// Define a struct
struct User {
    username: String,
    email: String,
    age: u32,
    active: bool,
}

// Create an instance
let user1 = User {
    username: String::from("alice123"),
    email: String::from("alice@example.com"),
    age: 25,
    active: true,
};

// Access fields
println!("User: {}", user1.username);
println!("Email: {}", user1.email);`}
          />

          <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mt-6">
            <p className="text-blue-800">
              <strong>💡 Tip:</strong> Struct field names must be specified when creating instances, 
              making your code more readable and less error-prone.
            </p>
          </div>
        </section>

        {/* Struct Methods */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Adding Methods to Structs</h2>
          <p className="text-gray-700 mb-4">
            You can add functionality to structs using implementation blocks:
          </p>
          
          <CodeBlock
            title="Struct with Methods"
            code={`struct Rectangle {
    width: u32,
    height: u32,
}

impl Rectangle {
    // Associated function (constructor)
    fn new(width: u32, height: u32) -> Rectangle {
        Rectangle { width, height }
    }
    
    // Method that borrows self
    fn area(&self) -> u32 {
        self.width * self.height
    }
    
    // Method that takes ownership
    fn perimeter(&self) -> u32 {
        2 * (self.width + self.height)
    }
    
    // Method that mutates self
    fn double_size(&mut self) {
        self.width *= 2;
        self.height *= 2;
    }
}

// Usage
let mut rect = Rectangle::new(10, 20);
println!("Area: {}", rect.area());
println!("Perimeter: {}", rect.perimeter());

rect.double_size();
println!("New area: {}", rect.area());`}
          />
        </section>

        {/* Tuple Structs */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Tuple Structs</h2>
          <p className="text-gray-700 mb-4">
            Tuple structs have the added meaning the struct name provides but don't have names associated with their fields:
          </p>
          
          <CodeBlock
            title="Tuple Structs"
            code={`// Define tuple structs
struct Color(i32, i32, i32);
struct Point(i32, i32, i32);

// Create instances
let black = Color(0, 0, 0);
let origin = Point(0, 0, 0);

// Access by index
println!("Red value: {}", black.0);
println!("X coordinate: {}", origin.0);

// Destructure
let Color(r, g, b) = black;
println!("RGB: ({}, {}, {})", r, g, b);`}
          />
        </section>

        {/* Unit Structs */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Unit Structs</h2>
          <p className="text-gray-700 mb-4">
            Unit structs don't have any fields and are useful when you need to implement a trait on some type 
            but don't have any data to store:
          </p>
          
          <CodeBlock
            title="Unit Structs"
            code={`// Define unit structs
struct AlwaysEqual;

impl PartialEq for AlwaysEqual {
    fn eq(&self, _other: &Self) -> bool {
        true
    }
}

// Create instances
let subject = AlwaysEqual;
let other = AlwaysEqual;

println!("Are they equal? {}", subject == other); // true`}
          />
        </section>

        {/* Struct Update Syntax */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Struct Update Syntax</h2>
          <p className="text-gray-700 mb-4">
            Create new instances based on existing ones using the struct update syntax:
          </p>
          
          <CodeBlock
            title="Struct Update Syntax"
            code={`struct User {
    username: String,
    email: String,
    age: u32,
    active: bool,
}

let user1 = User {
    username: String::from("alice"),
    email: String::from("alice@example.com"),
    age: 25,
    active: true,
};

// Create user2 with most values from user1
let user2 = User {
    email: String::from("bob@example.com"),
    username: String::from("bob"),
    ..user1  // This moves user1, so user1 can no longer be used
};

// Alternative: if you want to keep user1 usable
let user3 = User {
    email: String::from("carol@example.com"),
    username: String::from("carol"),
    age: user1.age,        // Copy primitive types
    active: user1.active,  // Copy primitive types
};`}
          />
        </section>

        {/* Best Practices */}
        <section className="mb-12">
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-green-800 mb-3">✅ Best Practices</h3>
            <ul className="space-y-2 text-green-700">
              <li>• Use descriptive names for both structs and their fields</li>
              <li>• Group related data together in a single struct</li>
              <li>• Use methods to encapsulate behavior related to the struct's data</li>
              <li>• Consider using tuple structs for simple wrappers around single values</li>
              <li>• Be mindful of ownership when using struct update syntax</li>
            </ul>
          </div>
        </section>

        {/* Navigation */}
        <div className="flex justify-between items-center mt-12 pt-8 border-t">
          <div>
            <p className="text-sm text-gray-500">Next Topic</p>
            <a href="/enums" className="text-rust-600 font-medium hover:text-rust-700">
              Learn about Enums →
            </a>
          </div>
          <a 
            href="/exercises" 
            className="rust-gradient text-white px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
          >
            Practice with Exercises
          </a>
        </div>
      </main>
    </div>
  )
}