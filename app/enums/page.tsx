import Navigation from '../components/Navigation'
import CodeBlock from '../components/CodeBlock'

export default function EnumsPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-rust-100 rounded-xl mx-auto mb-4 flex items-center justify-center">
            <span className="text-rust-600 font-mono font-bold text-xl">|</span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Rust <span className="code-highlight">Enums</span>
          </h1>
          <p className="text-lg text-gray-600">
            Master Rust's powerful enum system for representing different states and variants
          </p>
        </div>

        {/* Introduction */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">What are Enums?</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            Enums (enumerations) allow you to define a type by enumerating its possible variants. 
            They're incredibly powerful in Rust because each variant can hold different types and amounts of data. 
            Enums are perfect for representing data that can be one of several different things.
          </p>
        </section>

        {/* Basic Enum */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Simple Enums</h2>
          <p className="text-gray-700 mb-4">
            The most basic enum defines a set of possible values:
          </p>
          
          <CodeBlock
            title="Basic Enum Definition"
            code={`// Define an enum
enum Direction {
    North,
    South,
    East,
    West,
}

// Create enum values
let direction = Direction::North;
let another_direction = Direction::East;

// Use in match expressions
match direction {
    Direction::North => println!("Heading north!"),
    Direction::South => println!("Going south!"),
    Direction::East => println!("Moving east!"),
    Direction::West => println!("Traveling west!"),
}`}
          />

          <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mt-6">
            <p className="text-blue-800">
              <strong>💡 Tip:</strong> Enum variants are accessed using the `::` syntax. 
              The match expression ensures you handle all possible variants.
            </p>
          </div>
        </section>

        {/* Enums with Data */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Enums with Associated Data</h2>
          <p className="text-gray-700 mb-4">
            Enum variants can store different types of data:
          </p>
          
          <CodeBlock
            title="Enums with Data"
            code={`// Enum variants can hold different data types
enum Message {
    Quit,                       // No data
    Move { x: i32, y: i32 },   // Named fields (like struct)
    Write(String),              // Single value
    ChangeColor(i32, i32, i32), // Multiple values (like tuple)
}

// Create instances
let msg1 = Message::Quit;
let msg2 = Message::Move { x: 10, y: 20 };
let msg3 = Message::Write(String::from("Hello!"));
let msg4 = Message::ChangeColor(255, 0, 0);

// Pattern match to extract data
match msg2 {
    Message::Quit => println!("Quit message"),
    Message::Move { x, y } => println!("Move to ({}, {})", x, y),
    Message::Write(text) => println!("Text: {}", text),
    Message::ChangeColor(r, g, b) => println!("RGB: ({}, {}, {})", r, g, b),
}`}
          />
        </section>

        {/* Option Enum */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">3. The Option Enum</h2>
          <p className="text-gray-700 mb-4">
            One of the most important enums in Rust is <code className="bg-gray-100 px-1 rounded">Option&lt;T&gt;</code>, 
            which represents either a value or nothing:
          </p>
          
          <CodeBlock
            title="Option Enum"
            code={`// Option is defined in the standard library as:
// enum Option<T> {
//     None,
//     Some(T),
// }

// Using Option to handle potentially missing values
fn find_user(id: u32) -> Option<String> {
    if id == 1 {
        Some(String::from("Alice"))
    } else {
        None
    }
}

// Pattern matching with Option
let user = find_user(1);
match user {
    Some(name) => println!("Found user: {}", name),
    None => println!("User not found"),
}

// Using if let for cleaner syntax
if let Some(name) = find_user(1) {
    println!("User found: {}", name);
}

// Using unwrap_or for default values
let name = find_user(2).unwrap_or(String::from("Guest"));
println!("Welcome, {}!", name);`}
          />
        </section>

        {/* Result Enum */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">4. The Result Enum</h2>
          <p className="text-gray-700 mb-4">
            The <code className="bg-gray-100 px-1 rounded">Result&lt;T, E&gt;</code> enum is used for error handling:
          </p>
          
          <CodeBlock
            title="Result Enum"
            code={`// Result is defined as:
// enum Result<T, E> {
//     Ok(T),
//     Err(E),
// }

// Function that might fail
fn divide(a: f64, b: f64) -> Result<f64, String> {
    if b == 0.0 {
        Err(String::from("Cannot divide by zero"))
    } else {
        Ok(a / b)
    }
}

// Handling Results
match divide(10.0, 2.0) {
    Ok(result) => println!("Result: {}", result),
    Err(error) => println!("Error: {}", error),
}

// Using ? operator for error propagation
fn calculate() -> Result<f64, String> {
    let result = divide(20.0, 4.0)?; // Propagates error if any
    Ok(result * 2.0)
}

// Using unwrap_or_else for error handling
let result = divide(10.0, 0.0).unwrap_or_else(|err| {
    println!("Error occurred: {}", err);
    0.0 // default value
});`}
          />
        </section>

        {/* Enum Methods */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Adding Methods to Enums</h2>
          <p className="text-gray-700 mb-4">
            Like structs, enums can have methods implemented on them:
          </p>
          
          <CodeBlock
            title="Enum Methods"
            code={`enum Shape {
    Circle(f64),                    // radius
    Rectangle(f64, f64),           // width, height
    Triangle(f64, f64, f64),       // three sides
}

impl Shape {
    // Associated function (constructor)
    fn new_circle(radius: f64) -> Shape {
        Shape::Circle(radius)
    }
    
    // Method to calculate area
    fn area(&self) -> f64 {
        match self {
            Shape::Circle(radius) => std::f64::consts::PI * radius * radius,
            Shape::Rectangle(width, height) => width * height,
            Shape::Triangle(a, b, c) => {
                // Using Heron's formula
                let s = (a + b + c) / 2.0;
                (s * (s - a) * (s - b) * (s - c)).sqrt()
            }
        }
    }
    
    // Method to get shape type
    fn shape_type(&self) -> &str {
        match self {
            Shape::Circle(_) => "Circle",
            Shape::Rectangle(_, _) => "Rectangle", 
            Shape::Triangle(_, _, _) => "Triangle",
        }
    }
}

// Usage
let circle = Shape::new_circle(5.0);
let rectangle = Shape::Rectangle(4.0, 6.0);

println!("{}: Area = {:.2}", circle.shape_type(), circle.area());
println!("{}: Area = {:.2}", rectangle.shape_type(), rectangle.area());`}
          />
        </section>

        {/* Advanced Patterns */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Advanced Pattern Matching</h2>
          <p className="text-gray-700 mb-4">
            Rust's pattern matching with enums is very powerful:
          </p>
          
          <CodeBlock
            title="Advanced Pattern Matching"
            code={`enum Command {
    Move { x: i32, y: i32 },
    Rotate(f64),
    Scale(f64),
    Compound(Vec<Command>),
}

fn execute_command(cmd: &Command) {
    match cmd {
        // Match specific values
        Command::Move { x: 0, y: 0 } => println!("No movement"),
        
        // Match with guards
        Command::Move { x, y } if *x < 0 && *y < 0 => {
            println!("Moving to negative quadrant: ({}, {})", x, y)
        },
        
        // Regular pattern matching
        Command::Move { x, y } => println!("Moving to ({}, {})", x, y),
        
        // Match ranges
        Command::Rotate(angle) if *angle >= 0.0 && *angle <= 360.0 => {
            println!("Valid rotation: {} degrees", angle)
        },
        Command::Rotate(angle) => println!("Invalid rotation: {}", angle),
        
        // Match and bind values
        Command::Scale(factor) => match factor {
            f if *f > 1.0 => println!("Scaling up by {}", f),
            f if *f < 1.0 => println!("Scaling down by {}", f),
            _ => println!("No scaling"),
        },
        
        // Nested matching
        Command::Compound(commands) => {
            println!("Executing {} commands", commands.len());
            for cmd in commands {
                execute_command(cmd);
            }
        }
    }
}`}
          />
        </section>

        {/* Best Practices */}
        <section className="mb-12">
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-green-800 mb-3">✅ Best Practices</h3>
            <ul className="space-y-2 text-green-700">
              <li>• Use enums when you have a fixed set of possibilities</li>
              <li>• Prefer <code className="bg-green-100 px-1 rounded">Option</code> over null values</li>
              <li>• Use <code className="bg-green-100 px-1 rounded">Result</code> for error handling instead of exceptions</li>
              <li>• Always handle all enum variants in match expressions</li>
              <li>• Use pattern guards for complex matching conditions</li>
              <li>• Consider using <code className="bg-green-100 px-1 rounded">if let</code> for single-variant matching</li>
            </ul>
          </div>
        </section>

        {/* Common Pitfalls */}
        <section className="mb-12">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-red-800 mb-3">⚠️ Common Pitfalls</h3>
            <ul className="space-y-2 text-red-700">
              <li>• Don't use <code className="bg-red-100 px-1 rounded">unwrap()</code> in production code without good reason</li>
              <li>• Remember that enum variants are not types themselves</li>
              <li>• Be careful with ownership when pattern matching</li>
              <li>• Don't forget the <code className="bg-red-100 px-1 rounded">_</code> wildcard for exhaustive matching</li>
            </ul>
          </div>
        </section>

        {/* Navigation */}
        <div className="flex justify-between items-center mt-12 pt-8 border-t">
          <div>
            <p className="text-sm text-gray-500">Previous Topic</p>
            <a href="/structs" className="text-rust-600 font-medium hover:text-rust-700">
              ← Learn about Structs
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