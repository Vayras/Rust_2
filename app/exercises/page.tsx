import Navigation from '../components/Navigation'
import Exercise from '../components/Exercise'

export default function ExercisesPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-rust-100 rounded-xl mx-auto mb-4 flex items-center justify-center">
            <span className="text-rust-600 font-mono font-bold text-xl">⚡</span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Practice <span className="code-highlight">Exercises</span>
          </h1>
          <p className="text-lg text-gray-600">
            Test your knowledge with hands-on coding challenges
          </p>
        </div>

        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <span className="w-8 h-8 bg-rust-100 rounded-lg flex items-center justify-center mr-3">
              <span className="text-rust-600 font-mono font-bold text-sm">{ }</span>
            </span>
            Structs Exercises
          </h2>

          <Exercise
            title="1. Create a Book Struct"
            description="Define a struct to represent a book with title, author, pages, and availability status. Then create an instance and print its details."
            initialCode={`// Define your Book struct here

// Create an instance and print its details
fn main() {
    // Your code here
}`}
            solution={`struct Book {
    title: String,
    author: String,
    pages: u32,
    available: bool,
}

fn main() {
    let book = Book {
        title: String::from("The Rust Programming Language"),
        author: String::from("Steve Klabnik and Carol Nichols"),
        pages: 552,
        available: true,
    };
    
    println!("Title: {}", book.title);
    println!("Author: {}", book.author);
    println!("Pages: {}", book.pages);
    println!("Available: {}", book.available);
}`}
            hint="Remember to use String::from() for owned string data, and don't forget to make all fields accessible."
            testCases={[
              "Title: The Rust Programming Language",
              "Author: Steve Klabnik and Carol Nichols", 
              "Pages: 552",
              "Available: true"
            ]}
          />

          <Exercise
            title="2. Add Methods to Rectangle"
            description="Create a Rectangle struct with width and height fields. Add methods to calculate area, perimeter, and check if it's a square."
            initialCode={`struct Rectangle {
    width: u32,
    height: u32,
}

impl Rectangle {
    // Add your methods here
}

fn main() {
    let rect = Rectangle { width: 10, height: 20 };
    // Test your methods here
}`}
            solution={`struct Rectangle {
    width: u32,
    height: u32,
}

impl Rectangle {
    fn new(width: u32, height: u32) -> Rectangle {
        Rectangle { width, height }
    }
    
    fn area(&self) -> u32 {
        self.width * self.height
    }
    
    fn perimeter(&self) -> u32 {
        2 * (self.width + self.height)
    }
    
    fn is_square(&self) -> bool {
        self.width == self.height
    }
}

fn main() {
    let rect = Rectangle::new(10, 20);
    let square = Rectangle::new(15, 15);
    
    println!("Rectangle area: {}", rect.area());
    println!("Rectangle perimeter: {}", rect.perimeter());
    println!("Is rectangle a square? {}", rect.is_square());
    
    println!("Square area: {}", square.area());
    println!("Is square a square? {}", square.is_square());
}`}
            hint="Use &self for methods that only read the struct's data. Consider adding a constructor method too."
            testCases={[
              "Rectangle area: 200",
              "Rectangle perimeter: 60",
              "Is rectangle a square? false"
            ]}
          />
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <span className="w-8 h-8 bg-rust-100 rounded-lg flex items-center justify-center mr-3">
              <span className="text-rust-600 font-mono font-bold text-sm">|</span>
            </span>
            Enums Exercises
          </h2>

          <Exercise
            title="3. Traffic Light State Machine"
            description="Create an enum for traffic light states (Red, Yellow, Green) with a method to get the next state and the duration in seconds."
            initialCode={`// Define your TrafficLight enum here

impl TrafficLight {
    // Add methods here
}

fn main() {
    let light = TrafficLight::Red;
    // Test your implementation
}`}
            solution={`enum TrafficLight {
    Red,
    Yellow, 
    Green,
}

impl TrafficLight {
    fn next(&self) -> TrafficLight {
        match self {
            TrafficLight::Red => TrafficLight::Green,
            TrafficLight::Yellow => TrafficLight::Red,
            TrafficLight::Green => TrafficLight::Yellow,
        }
    }
    
    fn duration(&self) -> u32 {
        match self {
            TrafficLight::Red => 60,
            TrafficLight::Yellow => 10,
            TrafficLight::Green => 45,
        }
    }
    
    fn color(&self) -> &str {
        match self {
            TrafficLight::Red => "Red",
            TrafficLight::Yellow => "Yellow", 
            TrafficLight::Green => "Green",
        }
    }
}

fn main() {
    let mut light = TrafficLight::Red;
    
    for _ in 0..4 {
        println!("{} light - Duration: {} seconds", light.color(), light.duration());
        light = light.next();
    }
}`}
            hint="Think about the typical traffic light cycle. Red usually goes to Green, not Yellow."
            testCases={[
              "Red light - Duration: 60 seconds",
              "Green light - Duration: 45 seconds",
              "Yellow light - Duration: 10 seconds"
            ]}
          />
        </section>

        <div className="bg-gradient-to-r from-rust-50 to-orange-50 rounded-xl p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4">💡 Practice Tips</h3>
          <ul className="space-y-2 text-gray-700">
            <li>• Start with the structure - define your structs and enums first</li>
            <li>• Use pattern matching extensively with enums</li>
            <li>• Remember to handle ownership and borrowing correctly</li>
            <li>• Test your code with different inputs</li>
          </ul>
        </div>

        <div className="flex justify-between items-center mt-12 pt-8 border-t">
          <div>
            <p className="text-sm text-gray-500">Review Concepts</p>
            <div className="flex gap-4 mt-2">
              <a href="/structs" className="text-rust-600 font-medium hover:text-rust-700">
                Structs
              </a>
              <a href="/enums" className="text-rust-600 font-medium hover:text-rust-700">
                Enums
              </a>
            </div>
          </div>
          <a 
            href="/" 
            className="rust-gradient text-white px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
          >
            Back to Home
          </a>
        </div>
      </main>
    </div>
  )
}