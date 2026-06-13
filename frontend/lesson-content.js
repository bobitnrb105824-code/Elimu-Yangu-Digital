// Lesson content database for all subjects
const LESSONS = {
    english: {
        subject: 'English Language',
        lessons: {
            1: {
                title: 'Parts of Speech',
                content: `
                    <div class="lesson-content">
                        <h2>📖 What You'll Learn</h2>
                        <p>In this lesson, you will learn about the fundamental building blocks of English grammar: the parts of speech.</p>

                        <h2>📝 The 8 Parts of Speech</h2>
                        <p><strong>1. Nouns:</strong> Words that name people, places, things, or ideas.</p>
                        <div class="example-box">
                            <strong>Examples:</strong> student, school, book, happiness, Kenya
                        </div>

                        <p><strong>2. Pronouns:</strong> Words that replace nouns.</p>
                        <div class="example-box">
                            <strong>Examples:</strong> I, you, he, she, it, they, we
                        </div>

                        <p><strong>3. Verbs:</strong> Action words or state of being.</p>
                        <div class="example-box">
                            <strong>Examples:</strong> run, study, is, become, think
                        </div>

                        <p><strong>4. Adjectives:</strong> Words that describe nouns.</p>
                        <div class="example-box">
                            <strong>Examples:</strong> beautiful, intelligent, red, happy, tall
                        </div>

                        <h2>💡 Practice Tip</h2>
                        <p>Try to identify the parts of speech in sentences you read every day!</p>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> What part of speech is the word "beautiful"?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" onclick="selectAnswer(this, false)">A) Noun</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">B) Verb</div>
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">C) Adjective</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) Pronoun</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            },
            2: {
                title: 'Sentence Structure',
                content: `
                    <div class="lesson-content">
                        <h2>📖 Building Sentences</h2>
                        <p>A sentence is a group of words that expresses a complete thought. Every sentence needs a subject and a predicate.</p>

                        <h2>📝 Parts of a Sentence</h2>
                        <p><strong>Subject:</strong> Who or what the sentence is about.</p>
                        <div class="example-box">
                            <strong>Example:</strong> <u>The students</u> are studying hard.
                        </div>

                        <p><strong>Predicate:</strong> What the subject does or is.</p>
                        <div class="example-box">
                            <strong>Example:</strong> The students <u>are studying hard</u>.
                        </div>

                        <h2>Types of Sentences</h2>
                        <p><strong>1. Declarative:</strong> Makes a statement (ends with a period)</p>
                        <p><strong>2. Interrogative:</strong> Asks a question (ends with ?)</p>
                        <p><strong>3. Imperative:</strong> Gives a command</p>
                        <p><strong>4. Exclamatory:</strong> Shows strong emotion (ends with !)</p>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> "Where is the library?" is what type of sentence?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" onclick="selectAnswer(this, false)">A) Declarative</div>
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">B) Interrogative</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">C) Imperative</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) Exclamatory</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            },
            3: {
                title: 'Reading Comprehension',
                content: `
                    <div class="lesson-content">
                        <h2>📖 Understanding What You Read</h2>
                        <p>Reading comprehension means understanding the meaning and message in a text.</p>

                        <h2>📝 Tips for Better Comprehension</h2>
                        <p><strong>1. Preview:</strong> Look at the title and headings first</p>
                        <p><strong>2. Read Actively:</strong> Ask questions as you read</p>
                        <p><strong>3. Take Notes:</strong> Write down main ideas</p>
                        <p><strong>4. Summarize:</strong> Retell in your own words</p>

                        <div class="example-box">
                            <strong>Practice Text:</strong> "Kenya is a beautiful country in East Africa. It has diverse wildlife, stunning landscapes, and rich culture."<br><br>
                            <strong>Main Idea:</strong> Kenya has many attractive features.
                        </div>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> What is the main purpose of reading comprehension?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" onclick="selectAnswer(this, false)">A) Reading fast</div>
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">B) Understanding the text</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">C) Memorizing words</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) Writing neatly</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            },
            4: {
                title: 'Writing Skills',
                content: `
                    <div class="lesson-content">
                        <h2>📖 Effective Writing</h2>
                        <p>Good writing is clear, organized, and interesting to read.</p>

                        <h2>📝 Steps in Writing</h2>
                        <p><strong>1. Planning:</strong> Think about what you want to say</p>
                        <p><strong>2. Drafting:</strong> Write your first version</p>
                        <p><strong>3. Revising:</strong> Improve your ideas and organization</p>
                        <p><strong>4. Editing:</strong> Fix grammar and spelling</p>

                        <div class="example-box">
                            <strong>Good Paragraph Structure:</strong><br>
                            • Topic sentence (main idea)<br>
                            • Supporting details<br>
                            • Concluding sentence
                        </div>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> What should come first in a paragraph?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">A) Topic sentence</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">B) Supporting details</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">C) Conclusion</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) Examples</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            },
            5: {
                title: 'Vocabulary Building',
                content: `
                    <div class="lesson-content">
                        <h2>📖 Expanding Your Word Power</h2>
                        <p>A strong vocabulary helps you express yourself clearly and understand what you read.</p>

                        <h2>📝 Ways to Learn New Words</h2>
                        <p><strong>1. Context Clues:</strong> Guess meaning from surrounding words</p>
                        <p><strong>2. Use a Dictionary:</strong> Look up unfamiliar words</p>
                        <p><strong>3. Practice:</strong> Use new words in sentences</p>
                        <p><strong>4. Read Widely:</strong> Books, newspapers, magazines</p>

                        <div class="example-box">
                            <strong>Example:</strong> "The student was diligent in her studies."<br>
                            Context clue: "in her studies" suggests diligent means hardworking
                        </div>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> What does "diligent" mean?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" onclick="selectAnswer(this, false)">A) Lazy</div>
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">B) Hardworking</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">C) Confused</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) Tired</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            },
            6: {
                title: 'Grammar Essentials',
                content: `
                    <div class="lesson-content">
                        <h2>📖 Grammar Rules</h2>
                        <p>Grammar is the set of rules that help us use language correctly.</p>

                        <h2>📝 Key Grammar Rules</h2>
                        <p><strong>Subject-Verb Agreement:</strong> Singular subjects take singular verbs</p>
                        <div class="example-box">
                            <strong>Correct:</strong> She <u>runs</u> fast.<br>
                            <strong>Wrong:</strong> She <u>run</u> fast.
                        </div>

                        <p><strong>Tenses:</strong> Show when something happens</p>
                        <div class="example-box">
                            • Present: I <u>study</u> every day<br>
                            • Past: I <u>studied</u> yesterday<br>
                            • Future: I <u>will study</u> tomorrow
                        </div>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> Which sentence is correct?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" onclick="selectAnswer(this, false)">A) He go to school</div>
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">B) He goes to school</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">C) He going to school</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) He gone to school</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            }
                    <div class="lesson-content">
                        <h2>📖 Building Sentences</h2>
                        <p>A sentence is a group of words that expresses a complete thought. Every sentence needs a subject and a predicate.</p>

                        <h2>📝 Parts of a Sentence</h2>
                        <p><strong>Subject:</strong> Who or what the sentence is about.</p>
                        <div class="example-box">
                            <strong>Example:</strong> <u>The students</u> are studying hard.
                        </div>

                        <p><strong>Predicate:</strong> What the subject does or is.</p>
                        <div class="example-box">
                            <strong>Example:</strong> The students <u>are studying hard</u>.
                        </div>

                        <h2>Types of Sentences</h2>
                        <p><strong>1. Declarative:</strong> Makes a statement (ends with a period)</p>
                        <p><strong>2. Interrogative:</strong> Asks a question (ends with ?)</p>
                        <p><strong>3. Imperative:</strong> Gives a command</p>
                        <p><strong>4. Exclamatory:</strong> Shows strong emotion (ends with !)</p>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> "Where is the library?" is what type of sentence?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" onclick="selectAnswer(this, false)">A) Declarative</div>
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">B) Interrogative</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">C) Imperative</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) Exclamatory</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            }
        }
    },

    mathematics: {
        subject: 'Mathematics',
        lessons: {
            1: {
                title: 'Basic Arithmetic Operations',
                content: `
                    <div class="lesson-content">
                        <h2>📖 The Four Operations</h2>
                        <p>Mathematics has four basic operations: addition, subtraction, multiplication, and division.</p>

                        <h2>➕ Addition</h2>
                        <p>Adding numbers together to get a sum.</p>
                        <div class="example-box">
                            <strong>Example:</strong> 5 + 3 = 8
                        </div>

                        <h2>➖ Subtraction</h2>
                        <p>Taking one number away from another.</p>
                        <div class="example-box">
                            <strong>Example:</strong> 10 - 4 = 6
                        </div>

                        <h2>✖️ Multiplication</h2>
                        <p>Repeated addition of the same number.</p>
                        <div class="example-box">
                            <strong>Example:</strong> 4 × 3 = 12 (which is 4 + 4 + 4)
                        </div>

                        <h2>➗ Division</h2>
                        <p>Splitting a number into equal parts.</p>
                        <div class="example-box">
                            <strong>Example:</strong> 15 ÷ 3 = 5
                        </div>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> What is 7 × 8?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" onclick="selectAnswer(this, false)">A) 54</div>
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">B) 56</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">C) 63</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) 49</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            },
            2: {
                title: 'Introduction to Algebra',
                content: `
                    <div class="lesson-content">
                        <h2>📖 What is Algebra?</h2>
                        <p>Algebra uses letters (called variables) to represent unknown numbers.</p>

                        <h2>📝 Variables</h2>
                        <p>A variable is a letter that stands for a number we don't know yet.</p>
                        <div class="example-box">
                            <strong>Example:</strong> In x + 5 = 12, the variable is x
                        </div>

                        <h2>Solving Simple Equations</h2>
                        <p>To solve an equation, find the value of the variable.</p>
                        <div class="example-box">
                            <strong>Example:</strong> x + 5 = 12<br>
                            Subtract 5 from both sides: x = 7
                        </div>

                        <h2>💡 Key Rule</h2>
                        <p>What you do to one side of an equation, you must do to the other side!</p>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> If x + 3 = 10, what is x?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" onclick="selectAnswer(this, false)">A) 13</div>
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">B) 7</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">C) 3</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) 10</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            },
            3: {
                title: 'Fractions and Decimals',
                content: `
                    <div class="lesson-content">
                        <h2>📖 Understanding Fractions</h2>
                        <p>A fraction represents a part of a whole.</p>

                        <h2>📝 Parts of a Fraction</h2>
                        <div class="example-box">
                            <strong>3/4</strong><br>
                            • Numerator (top): 3 (parts we have)<br>
                            • Denominator (bottom): 4 (total parts)
                        </div>

                        <h2>Converting to Decimals</h2>
                        <p>Divide the numerator by the denominator.</p>
                        <div class="example-box">
                            1/2 = 0.5<br>
                            3/4 = 0.75<br>
                            1/4 = 0.25
                        </div>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> What is 1/2 as a decimal?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" onclick="selectAnswer(this, false)">A) 0.25</div>
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">B) 0.5</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">C) 0.75</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) 1.0</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            },
            4: {
                title: 'Geometry Basics',
                content: `
                    <div class="lesson-content">
                        <h2>📖 Introduction to Shapes</h2>
                        <p>Geometry is the study of shapes, sizes, and positions.</p>

                        <h2>📝 Common Shapes</h2>
                        <p><strong>Circle:</strong> All points equal distance from center</p>
                        <p><strong>Square:</strong> 4 equal sides, 4 right angles</p>
                        <p><strong>Rectangle:</strong> 4 sides, opposite sides equal</p>
                        <p><strong>Triangle:</strong> 3 sides, 3 angles</p>

                        <h2>Perimeter and Area</h2>
                        <div class="example-box">
                            <strong>Rectangle:</strong><br>
                            • Perimeter = 2(length + width)<br>
                            • Area = length × width
                        </div>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> A square has how many equal sides?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" onclick="selectAnswer(this, false)">A) 2</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">B) 3</div>
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">C) 4</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) 5</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            },
            5: {
                title: 'Linear Equations',
                content: `
                    <div class="lesson-content">
                        <h2>📖 Solving Linear Equations</h2>
                        <p>Linear equations have variables with no exponents.</p>

                        <h2>📝 Steps to Solve</h2>
                        <p><strong>1.</strong> Simplify both sides</p>
                        <p><strong>2.</strong> Get variables on one side</p>
                        <p><strong>3.</strong> Isolate the variable</p>

                        <div class="example-box">
                            <strong>Example:</strong> 2x + 3 = 11<br>
                            Step 1: 2x = 11 - 3<br>
                            Step 2: 2x = 8<br>
                            Step 3: x = 4
                        </div>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> If 3x = 15, what is x?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" onclick="selectAnswer(this, false)">A) 3</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">B) 12</div>
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">C) 5</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) 18</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            },
            6: {
                title: 'Pythagorean Theorem',
                content: `
                    <div class="lesson-content">
                        <h2>📖 The Pythagorean Theorem</h2>
                        <p>In a right triangle, a² + b² = c²</p>

                        <h2>📝 Understanding the Formula</h2>
                        <p><strong>a</strong> and <strong>b</strong> = legs of the triangle</p>
                        <p><strong>c</strong> = hypotenuse (longest side)</p>

                        <div class="example-box">
                            <strong>Example:</strong> If a = 3 and b = 4<br>
                            3² + 4² = c²<br>
                            9 + 16 = c²<br>
                            25 = c²<br>
                            c = 5
                        </div>

                        <h2>💡 Real-World Uses</h2>
                        <p>Construction, navigation, computer graphics</p>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> In the formula a² + b² = c², what is c?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" onclick="selectAnswer(this, false)">A) Any side</div>
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">B) The hypotenuse</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">C) The shortest side</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) The area</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            }
                    <div class="lesson-content">
                        <h2>📖 What is Algebra?</h2>
                        <p>Algebra uses letters (called variables) to represent unknown numbers.</p>

                        <h2>📝 Variables</h2>
                        <p>A variable is a letter that stands for a number we don't know yet.</p>
                        <div class="example-box">
                            <strong>Example:</strong> In x + 5 = 12, the variable is x
                        </div>

                        <h2>Solving Simple Equations</h2>
                        <p>To solve an equation, find the value of the variable.</p>
                        <div class="example-box">
                            <strong>Example:</strong> x + 5 = 12<br>
                            Subtract 5 from both sides: x = 7
                        </div>

                        <h2>💡 Key Rule</h2>
                        <p>What you do to one side of an equation, you must do to the other side!</p>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> If x + 3 = 10, what is x?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" onclick="selectAnswer(this, false)">A) 13</div>
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">B) 7</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">C) 3</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) 10</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            }
        }
    },

    chemistry: {
        subject: 'Chemistry',
        lessons: {
            1: {
                title: 'Introduction to Matter',
                content: `
                    <div class="lesson-content">
                        <h2>📖 What is Matter?</h2>
                        <p>Matter is anything that has mass and takes up space. Everything around you is made of matter!</p>

                        <h2>📝 Three States of Matter</h2>
                        <p><strong>1. Solid:</strong> Has a definite shape and volume</p>
                        <div class="example-box">
                            <strong>Examples:</strong> ice, wood, metal, rocks
                        </div>

                        <p><strong>2. Liquid:</strong> Has definite volume but takes the shape of its container</p>
                        <div class="example-box">
                            <strong>Examples:</strong> water, juice, oil, milk
                        </div>

                        <p><strong>3. Gas:</strong> No definite shape or volume, fills any container</p>
                        <div class="example-box">
                            <strong>Examples:</strong> air, oxygen, carbon dioxide, steam
                        </div>

                        <h2>🔄 Changes in State</h2>
                        <p>Matter can change from one state to another when heated or cooled.</p>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> What state of matter is water vapor?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" onclick="selectAnswer(this, false)">A) Solid</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">B) Liquid</div>
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">C) Gas</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) Plasma</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            },
            2: {
                title: 'Atomic Structure',
                content: `
                    <div class="lesson-content">
                        <h2>📖 What is an Atom?</h2>
                        <p>Atoms are the tiny building blocks of all matter. They are so small you can't see them!</p>

                        <h2>📝 Parts of an Atom</h2>
                        <p><strong>1. Protons:</strong> Positively charged particles in the nucleus</p>
                        <p><strong>2. Neutrons:</strong> Neutral particles (no charge) in the nucleus</p>
                        <p><strong>3. Electrons:</strong> Negatively charged particles orbiting the nucleus</p>

                        <div class="example-box">
                            <strong>Remember:</strong> Protons are positive (+), Electrons are negative (-), Neutrons are neutral (0)
                        </div>

                        <h2>⚛️ Atomic Number</h2>
                        <p>The number of protons in an atom determines what element it is.</p>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> Which part of an atom has a negative charge?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" onclick="selectAnswer(this, false)">A) Proton</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">B) Neutron</div>
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">C) Electron</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) Nucleus</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            },
            3: {
                title: 'The Periodic Table',
                content: `
                    <div class="lesson-content">
                        <h2>📖 Elements Organized</h2>
                        <p>The periodic table organizes all known chemical elements.</p>

                        <h2>📝 Groups and Periods</h2>
                        <p><strong>Groups:</strong> Vertical columns (elements with similar properties)</p>
                        <p><strong>Periods:</strong> Horizontal rows</p>

                        <div class="example-box">
                            <strong>Common Elements:</strong><br>
                            • H (Hydrogen) - lightest element<br>
                            • O (Oxygen) - we breathe it<br>
                            • Fe (Iron) - used in construction
                        </div>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> What is the chemical symbol for oxygen?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" onclick="selectAnswer(this, false)">A) Ox</div>
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">B) O</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">C) Og</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) O2</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            },
            4: {
                title: 'Chemical Bonding',
                content: `
                    <div class="lesson-content">
                        <h2>📖 How Atoms Connect</h2>
                        <p>Chemical bonds hold atoms together to form molecules.</p>

                        <h2>📝 Types of Bonds</h2>
                        <p><strong>Ionic Bonds:</strong> Transfer of electrons (metal + non-metal)</p>
                        <p><strong>Covalent Bonds:</strong> Sharing of electrons (non-metal + non-metal)</p>

                        <div class="example-box">
                            <strong>Example:</strong> Water (H₂O) - oxygen shares electrons with two hydrogen atoms
                        </div>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> Which bond involves sharing electrons?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" onclick="selectAnswer(this, false)">A) Ionic</div>
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">B) Covalent</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">C) Metallic</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) Hydrogen</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            },
            5: {
                title: 'Chemical Reactions',
                content: `
                    <div class="lesson-content">
                        <h2>📖 Matter Transforms</h2>
                        <p>Chemical reactions occur when substances combine or break apart to form new substances.</p>

                        <h2>📝 Signs of a Reaction</h2>
                        <p>• Color change<br>• Gas production (bubbles)<br>• Temperature change<br>• Precipitate formation</p>

                        <div class="example-box">
                            <strong>Example:</strong> Rusting iron<br>
                            Iron + Oxygen → Iron Oxide (rust)
                        </div>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> Bubbles forming is a sign of:</p>
                            <div class="quiz-options">
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">A) A chemical reaction</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">B) Nothing happening</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">C) Freezing</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) Melting</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            },
            6: {
                title: 'Acids and Bases',
                content: `
                    <div class="lesson-content">
                        <h2>📖 pH Scale</h2>
                        <p>The pH scale measures how acidic or basic a substance is.</p>

                        <h2>📝 pH Values</h2>
                        <p><strong>0-6:</strong> Acidic (lemon juice, vinegar)</p>
                        <p><strong>7:</strong> Neutral (pure water)</p>
                        <p><strong>8-14:</strong> Basic/Alkaline (soap, baking soda)</p>

                        <div class="example-box">
                            <strong>Indicators:</strong><br>
                            Litmus paper: Red in acids, Blue in bases
                        </div>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> What pH value is neutral?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" onclick="selectAnswer(this, false)">A) 0</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">B) 3</div>
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">C) 7</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) 14</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            }
                    <div class="lesson-content">
                        <h2>📖 What is an Atom?</h2>
                        <p>Atoms are the tiny building blocks of all matter. They are so small you can't see them!</p>

                        <h2>📝 Parts of an Atom</h2>
                        <p><strong>1. Protons:</strong> Positively charged particles in the nucleus</p>
                        <p><strong>2. Neutrons:</strong> Neutral particles (no charge) in the nucleus</p>
                        <p><strong>3. Electrons:</strong> Negatively charged particles orbiting the nucleus</p>

                        <div class="example-box">
                            <strong>Remember:</strong> Protons are positive (+), Electrons are negative (-), Neutrons are neutral (0)
                        </div>

                        <h2>⚛️ Atomic Number</h2>
                        <p>The number of protons in an atom determines what element it is.</p>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> Which part of an atom has a negative charge?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" onclick="selectAnswer(this, false)">A) Proton</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">B) Neutron</div>
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">C) Electron</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) Nucleus</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            }
        }
    },

    // Add more subjects...
    physics: {
        subject: 'Physics',
        lessons: {
            1: {
                title: 'Introduction to Physics',
                content: `
                    <div class="lesson-content">
                        <h2>📖 What is Physics?</h2>
                        <p>Physics is the study of matter, energy, and how they interact. It helps us understand how the universe works!</p>

                        <h2>📝 Key Concepts</h2>
                        <p><strong>Matter:</strong> Anything that has mass and takes up space</p>
                        <p><strong>Energy:</strong> The ability to do work or cause change</p>
                        <p><strong>Force:</strong> A push or pull on an object</p>

                        <div class="example-box">
                            <strong>Examples of Physics in Daily Life:</strong> Riding a bicycle, throwing a ball, using electricity, seeing light
                        </div>

                        <h2>⚖️ Measurements in Physics</h2>
                        <p>We use standard units to measure:</p>
                        <p>• Length: meters (m)</p>
                        <p>• Mass: kilograms (kg)</p>
                        <p>• Time: seconds (s)</p>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> What is the SI unit for measuring length?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" onclick="selectAnswer(this, false)">A) Kilogram</div>
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">B) Meter</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">C) Second</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) Newton</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            },
            2: {
                title: 'Motion and Speed',
                content: `
                    <div class="lesson-content">
                        <h2>📖 Understanding Motion</h2>
                        <p>Motion is when an object changes position over time.</p>

                        <h2>📝 Speed vs Velocity</h2>
                        <p><strong>Speed:</strong> How fast something moves (distance/time)</p>
                        <p><strong>Velocity:</strong> Speed with direction</p>

                        <div class="example-box">
                            <strong>Example:</strong> A car travels 100 km in 2 hours<br>
                            Speed = 100 km ÷ 2 hours = 50 km/h
                        </div>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> What is the formula for speed?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">A) Distance ÷ Time</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">B) Time ÷ Distance</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">C) Distance × Time</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) Force ÷ Mass</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            },
            3: {
                title: 'Forces and Newton\'s Laws',
                content: `
                    <div class="lesson-content">
                        <h2>📖 Newton's Laws of Motion</h2>
                        <p><strong>1st Law:</strong> An object stays at rest or in motion unless acted upon by force</p>
                        <p><strong>2nd Law:</strong> Force = Mass × Acceleration (F=ma)</p>
                        <p><strong>3rd Law:</strong> For every action, there's an equal and opposite reaction</p>

                        <div class="example-box">
                            <strong>Example of 3rd Law:</strong> When you jump, you push down on Earth, and Earth pushes you up
                        </div>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> What is Newton's 2nd Law formula?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">A) F = ma</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">B) E = mc²</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">C) v = d/t</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) p = mv</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            },
            4: {
                title: 'Work, Energy & Power',
                content: `
                    <div class="lesson-content">
                        <h2>📖 Energy Types</h2>
                        <p><strong>Kinetic Energy:</strong> Energy of movement</p>
                        <p><strong>Potential Energy:</strong> Stored energy</p>

                        <h2>📝 Work</h2>
                        <p>Work = Force × Distance</p>

                        <div class="example-box">
                            <strong>Example:</strong> Lifting a 10N object 2 meters high<br>
                            Work = 10N × 2m = 20 Joules
                        </div>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> What type of energy does a moving car have?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">A) Kinetic</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">B) Potential</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">C) Chemical</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) Nuclear</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            },
            5: {
                title: 'Electricity & Circuits',
                content: `
                    <div class="lesson-content">
                        <h2>📖 Electric Current</h2>
                        <p>Electricity is the flow of electrons through a conductor.</p>

                        <h2>📝 Ohm's Law</h2>
                        <p>V = I × R</p>
                        <p>• V = Voltage (volts)<br>• I = Current (amperes)<br>• R = Resistance (ohms)</p>

                        <div class="example-box">
                            <strong>Example:</strong> If V = 12V and R = 4Ω<br>
                            I = V/R = 12/4 = 3A
                        </div>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> What does "I" represent in Ohm's Law?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" onclick="selectAnswer(this, false)">A) Voltage</div>
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">B) Current</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">C) Resistance</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) Power</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            },
            6: {
                title: 'Light and Optics',
                content: `
                    <div class="lesson-content">
                        <h2>📖 Properties of Light</h2>
                        <p>Light travels in straight lines at 300,000 km/s.</p>

                        <h2>📝 Reflection and Refraction</h2>
                        <p><strong>Reflection:</strong> Light bounces off a surface</p>
                        <p><strong>Refraction:</strong> Light bends when entering a different medium</p>

                        <div class="example-box">
                            <strong>Examples:</strong><br>
                            • Mirror - reflection<br>
                            • Straw in water looks bent - refraction
                        </div>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> What happens when light bounces off a mirror?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">A) Reflection</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">B) Refraction</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">C) Diffraction</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) Absorption</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            }
        }
    },
                    <div class="lesson-content">
                        <h2>📖 What is Physics?</h2>
                        <p>Physics is the study of matter, energy, and how they interact. It helps us understand how the universe works!</p>

                        <h2>📝 Key Concepts</h2>
                        <p><strong>Matter:</strong> Anything that has mass and takes up space</p>
                        <p><strong>Energy:</strong> The ability to do work or cause change</p>
                        <p><strong>Force:</strong> A push or pull on an object</p>

                        <div class="example-box">
                            <strong>Examples of Physics in Daily Life:</strong> Riding a bicycle, throwing a ball, using electricity, seeing light
                        </div>

                        <h2>⚖️ Measurements in Physics</h2>
                        <p>We use standard units to measure:</p>
                        <p>• Length: meters (m)</p>
                        <p>• Mass: kilograms (kg)</p>
                        <p>• Time: seconds (s)</p>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> What is the SI unit for measuring length?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" onclick="selectAnswer(this, false)">A) Kilogram</div>
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">B) Meter</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">C) Second</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) Newton</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            }
        }
    },

    biology: {
        subject: 'Biology',
        lessons: {
            1: {
                title: 'Introduction to Life',
                content: `
                    <div class="lesson-content">
                        <h2>📖 What is Biology?</h2>
                        <p>Biology is the study of living things. It explores how organisms live, grow, and interact with each other.</p>

                        <h2>📝 Characteristics of Living Things</h2>
                        <p>All living things share these characteristics:</p>
                        <p><strong>1. Movement:</strong> Ability to move or change position</p>
                        <p><strong>2. Reproduction:</strong> Producing offspring</p>
                        <p><strong>3. Sensitivity:</strong> Responding to stimuli</p>
                        <p><strong>4. Growth:</strong> Increasing in size</p>
                        <p><strong>5. Respiration:</strong> Releasing energy from food</p>
                        <p><strong>6. Excretion:</strong> Removing waste products</p>
                        <p><strong>7. Nutrition:</strong> Taking in and using food</p>

                        <div class="example-box">
                            <strong>Remember with MRS GREN!</strong> Movement, Reproduction, Sensitivity, Growth, Respiration, Excretion, Nutrition
                        </div>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> Which process involves releasing energy from food?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" onclick="selectAnswer(this, false)">A) Excretion</div>
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">B) Respiration</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">C) Nutrition</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) Reproduction</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            },
            2: {
                title: 'Cell Structure',
                content: `
                    <div class="lesson-content">
                        <h2>📖 The Building Blocks</h2>
                        <p>Cells are the smallest units of life. All living things are made of cells.</p>

                        <h2>📝 Types of Cells</h2>
                        <p><strong>Plant Cells:</strong> Have cell wall, chloroplasts, large vacuole</p>
                        <p><strong>Animal Cells:</strong> No cell wall, no chloroplasts, small vacuoles</p>

                        <div class="example-box">
                            <strong>Common Parts:</strong><br>
                            • Nucleus - controls the cell<br>
                            • Cytoplasm - jelly-like substance<br>
                            • Cell membrane - controls what enters/exits
                        </div>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> Which part controls the cell?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">A) Nucleus</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">B) Cytoplasm</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">C) Cell wall</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) Vacuole</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            },
            3: {
                title: 'Photosynthesis',
                content: `
                    <div class="lesson-content">
                        <h2>📖 How Plants Make Food</h2>
                        <p>Photosynthesis is the process plants use to make food using sunlight.</p>

                        <h2>📝 The Equation</h2>
                        <p>Carbon Dioxide + Water + Light Energy → Glucose + Oxygen</p>

                        <div class="example-box">
                            <strong>What Plants Need:</strong><br>
                            • Sunlight<br>
                            • Carbon dioxide (from air)<br>
                            • Water (from soil)<br>
                            • Chlorophyll (green pigment)
                        </div>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> Where does photosynthesis mainly occur?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" onclick="selectAnswer(this, false)">A) Roots</div>
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">B) Leaves</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">C) Stem</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) Flowers</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            },
            4: {
                title: 'Human Digestive System',
                content: `
                    <div class="lesson-content">
                        <h2>📖 Breaking Down Food</h2>
                        <p>The digestive system breaks food into nutrients the body can use.</p>

                        <h2>📝 The Journey of Food</h2>
                        <p>1. Mouth - chewing, saliva<br>
                        2. Esophagus - tube to stomach<br>
                        3. Stomach - acid breaks down food<br>
                        4. Small intestine - absorbs nutrients<br>
                        5. Large intestine - absorbs water</p>

                        <div class="example-box">
                            <strong>Fun Fact:</strong> The small intestine is about 6 meters long!
                        </div>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> Where are most nutrients absorbed?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" onclick="selectAnswer(this, false)">A) Mouth</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">B) Stomach</div>
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">C) Small intestine</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) Large intestine</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            },
            5: {
                title: 'Genetics & Heredity',
                content: `
                    <div class="lesson-content">
                        <h2>📖 Passing on Traits</h2>
                        <p>Genetics is the study of how traits are passed from parents to offspring.</p>

                        <h2>📝 Key Terms</h2>
                        <p><strong>DNA:</strong> Contains genetic information</p>
                        <p><strong>Genes:</strong> Segments of DNA that code for traits</p>
                        <p><strong>Chromosomes:</strong> Structures that carry genes</p>

                        <div class="example-box">
                            <strong>Example:</strong> Eye color is determined by genes you inherit from your parents
                        </div>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> What carries genetic information?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">A) DNA</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">B) Proteins</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">C) Lipids</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) Carbohydrates</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            },
            6: {
                title: 'Ecology & Ecosystems',
                content: `
                    <div class="lesson-content">
                        <h2>📖 Living Together</h2>
                        <p>An ecosystem is all living things and their environment in an area.</p>

                        <h2>📝 Food Chains</h2>
                        <p>Energy flows through ecosystems in food chains:</p>
                        <p>Producer → Primary Consumer → Secondary Consumer → Decomposer</p>

                        <div class="example-box">
                            <strong>Example:</strong><br>
                            Grass → Zebra → Lion → Bacteria
                        </div>

                        <h2>🌍 Conservation</h2>
                        <p>Protecting ecosystems ensures biodiversity and balance.</p>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> What is at the start of most food chains?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">A) Producers (plants)</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">B) Consumers (animals)</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">C) Decomposers</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) Predators</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            }
        }
    },
                    <div class="lesson-content">
                        <h2>📖 What is Biology?</h2>
                        <p>Biology is the study of living things. It explores how organisms live, grow, and interact with each other.</p>

                        <h2>📝 Characteristics of Living Things</h2>
                        <p>All living things share these characteristics:</p>
                        <p><strong>1. Movement:</strong> Ability to move or change position</p>
                        <p><strong>2. Reproduction:</strong> Producing offspring</p>
                        <p><strong>3. Sensitivity:</strong> Responding to stimuli</p>
                        <p><strong>4. Growth:</strong> Increasing in size</p>
                        <p><strong>5. Respiration:</strong> Releasing energy from food</p>
                        <p><strong>6. Excretion:</strong> Removing waste products</p>
                        <p><strong>7. Nutrition:</strong> Taking in and using food</p>

                        <div class="example-box">
                            <strong>Remember with MRS GREN!</strong> Movement, Reproduction, Sensitivity, Growth, Respiration, Excretion, Nutrition
                        </div>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> Which process involves releasing energy from food?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" onclick="selectAnswer(this, false)">A) Excretion</div>
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">B) Respiration</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">C) Nutrition</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) Reproduction</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            }
        }
    },

    kiswahili: {
        subject: 'Kiswahili',
        lessons: {
            1: {
                title: 'Herufi na Sauti',
                content: `
                    <div class="lesson-content">
                        <h2>📖 Alfabeti ya Kiswahili</h2>
                        <p>Kiswahili kina herufi 24 katika alfabeti yake.</p>

                        <h2>📝 Herufi Irabu (Vowels)</h2>
                        <p>Kuna herufi tano za irabu: <strong>a, e, i, o, u</strong></p>

                        <div class="example-box">
                            <strong>Mifano:</strong><br>
                            • <strong>a</strong> - mama, baba<br>
                            • <strong>e</strong> - hele, sema<br>
                            • <strong>i</strong> - kiti, mimi<br>
                            • <strong>o</strong> - moto, bondo<br>
                            • <strong>u</strong> - mtu, siku
                        </div>

                        <h2>🗣️ Matamshi</h2>
                        <p>Kiswahili kinasomwa kama inavyoandikwa. Kila herufi ina sauti moja.</p>

                        <div class="example-box">
                            <strong>Zoezi:</strong> Soma maneno haya kwa sauti:<br>
                            shule, dada, watoto, chakula, kitabu
                        </div>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Zoezi Fupi</h2>
                        <div class="quiz-question">
                            <p><strong>Swali:</strong> Ni herufi ngapi za irabu ziko katika Kiswahili?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" onclick="selectAnswer(this, false)">A) 3</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">B) 4</div>
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">C) 5</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) 6</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Maliza Somo ✓</button>
                    </div>
                `
            },
            2: { title: 'Nomino na Ngeli', content: `<div class="lesson-content"><h2>Nomino</h2><p>Nomino ni majina ya watu, vitu, mahali.</p><div class="example-box">Mfano: mtu, mti, shule</div></div><div class="quiz-section"><h2>✅ Zoezi</h2><div class="quiz-question"><p><strong>Swali:</strong> "Shule" ni nomino ya ngeli gani?</p><div class="quiz-options"><div class="quiz-option" onclick="selectAnswer(this, false)">A) M-Wa</div><div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">B) Ji-Ma</div><div class="quiz-option" onclick="selectAnswer(this, false)">C) Ki-Vi</div><div class="quiz-option" onclick="selectAnswer(this, false)">D) U-Zi</div></div></div><button class="btn" onclick="completeLesson()">Maliza ✓</button></div>` },
            3: { title: 'Vitenzi', content: `<div class="lesson-content"><h2>Vitenzi</h2><p>Vitenzi ni maneno yanayoonyesha kitendo.</p><div class="example-box">Mfano: kusoma, kukimbia, kula</div></div><div class="quiz-section"><h2>✅ Zoezi</h2><div class="quiz-question"><p><strong>Swali:</strong> Neno "kusoma" ni aina gani?</p><div class="quiz-options"><div class="quiz-option" onclick="selectAnswer(this, false)">A) Nomino</div><div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">B) Kitenzi</div><div class="quiz-option" onclick="selectAnswer(this, false)">C) Kivumishi</div><div class="quiz-option" onclick="selectAnswer(this, false)">D) Kielezi</div></div></div><button class="btn" onclick="completeLesson()">Maliza ✓</button></div>` },
            4: { title: 'Nyakati za Kitenzi', content: `<div class="lesson-content"><h2>Nyakati</h2><p>Kitenzi kinabadilika kulingana na wakati.</p><div class="example-box">Ninasoma (sasa), Nilisoma (jana), Nitasoma (kesho)</div></div><div class="quiz-section"><h2>✅ Zoezi</h2><div class="quiz-question"><p><strong>Swali:</strong> "Nilisoma" ni wakati gani?</p><div class="quiz-options"><div class="quiz-option" onclick="selectAnswer(this, false)">A) Sasa</div><div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">B) Uliopita</div><div class="quiz-option" onclick="selectAnswer(this, false)">C) Ujao</div><div class="quiz-option" onclick="selectAnswer(this, false)">D) Timilifu</div></div></div><button class="btn" onclick="completeLesson()">Maliza ✓</button></div>` },
            5: { title: 'Sentensi', content: `<div class="lesson-content"><h2>Sentensi</h2><p>Sentensi ni kundi la maneno linaloeleza wazo kamili.</p><div class="example-box">Mfano: Watoto wanasoma shuleni.</div></div><div class="quiz-section"><h2>✅ Zoezi</h2><div class="quiz-question"><p><strong>Swali:</strong> Sentensi lazima iwe na:</p><div class="quiz-options"><div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">A) Kiima na kiarifu</div><div class="quiz-option" onclick="selectAnswer(this, false)">B) Nomino tu</div><div class="quiz-option" onclick="selectAnswer(this, false)">C) Kitenzi tu</div><div class="quiz-option" onclick="selectAnswer(this, false)">D) Kivumishi tu</div></div></div><button class="btn" onclick="completeLesson()">Maliza ✓</button></div>` },
            6: { title: 'Insha', content: `<div class="lesson-content"><h2>Kuandika Insha</h2><p>Insha ni maandishi yanayoeleza wazo kwa kina.</p><div class="example-box">Sehemu za insha: Utangulizi, Kiini, Hitimisho</div></div><div class="quiz-section"><h2>✅ Zoezi</h2><div class="quiz-question"><p><strong>Swali:</strong> Sehemu ya kwanza ya insha inaitwa:</p><div class="quiz-options"><div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">A) Utangulizi</div><div class="quiz-option" onclick="selectAnswer(this, false)">B) Kiini</div><div class="quiz-option" onclick="selectAnswer(this, false)">C) Hitimisho</div><div class="quiz-option" onclick="selectAnswer(this, false)">D) Kichwa</div></div></div><button class="btn" onclick="completeLesson()">Maliza ✓</button></div>` }
        }
    },
                    <div class="lesson-content">
                        <h2>📖 Alfabeti ya Kiswahili</h2>
                        <p>Kiswahili kina herufi 24 katika alfabeti yake.</p>

                        <h2>📝 Herufi Irabu (Vowels)</h2>
                        <p>Kuna herufi tano za iranzi: <strong>a, e, i, o, u</strong></p>

                        <div class="example-box">
                            <strong>Mifano:</strong><br>
                            • <strong>a</strong> - mama, baba<br>
                            • <strong>e</strong> - hele, sema<br>
                            • <strong>i</strong> - kiti, mimi<br>
                            • <strong>o</strong> - moto, bondo<br>
                            • <strong>u</strong> - mtu, siku
                        </div>

                        <h2>🗣️ Matamshi</h2>
                        <p>Kiswahili kinasomwa kama inavyoandikwa. Kila herufi ina sauti moja.</p>

                        <div class="example-box">
                            <strong>Zoezi:</strong> Soma maneno haya kwa sauti:<br>
                            shule, dada, watoto, chakula, kitabu
                        </div>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Zoezi Fupi</h2>
                        <div class="quiz-question">
                            <p><strong>Swali:</strong> Ni herufi ngapi za irabu ziko katika Kiswahili?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" onclick="selectAnswer(this, false)">A) 3</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">B) 4</div>
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">C) 5</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) 6</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Maliza Somo ✓</button>
                    </div>
                `
            }
        }
    },

    history: {
        subject: 'History',
        lessons: {
            1: {
                title: 'Pre-Colonial Kenya',
                content: `
                    <div class="lesson-content">
                        <h2>📖 Early Communities in Kenya</h2>
                        <p>Before colonial times, Kenya was home to many different communities with rich cultures and traditions.</p>

                        <h2>📝 Major Language Groups</h2>
                        <p><strong>1. Bantu:</strong> Kikuyu, Luhya, Kamba, Mijikenda</p>
                        <p><strong>2. Nilotic:</strong> Luo, Maasai, Kalenjin, Turkana</p>
                        <p><strong>3. Cushitic:</strong> Somali, Borana, Rendille</p>

                        <div class="example-box">
                            <strong>Way of Life:</strong> Communities practiced farming, herding, fishing, hunting, and trade
                        </div>

                        <h2>🏘️ Social Organization</h2>
                        <p>Communities were organized into clans and age groups. Elders made important decisions.</p>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> Which language group do the Luo belong to?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" onclick="selectAnswer(this, false)">A) Bantu</div>
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">B) Nilotic</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">C) Cushitic</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) Semitic</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            },
            2: { title: 'The Coastal Trade', content: `<div class="lesson-content"><h2>Arab Traders</h2><p>Arabs traded with coastal communities for centuries.</p><div class="example-box">Goods: gold, ivory, spices</div></div><div class="quiz-section"><h2>✅ Quiz</h2><div class="quiz-question"><p><strong>Question:</strong> What was traded on the coast?</p><div class="quiz-options"><div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">A) Gold and ivory</div><div class="quiz-option" onclick="selectAnswer(this, false)">B) Cars</div><div class="quiz-option" onclick="selectAnswer(this, false)">C) Phones</div><div class="quiz-option" onclick="selectAnswer(this, false)">D) Computers</div></div></div><button class="btn" onclick="completeLesson()">Complete ✓</button></div>` },
            3: { title: 'Colonial Period', content: `<div class="lesson-content"><h2>European Colonization</h2><p>Britain colonized Kenya in 1895.</p><div class="example-box">Effects: land loss, forced labor, new education</div></div><div class="quiz-section"><h2>✅ Quiz</h2><div class="quiz-question"><p><strong>Question:</strong> Which country colonized Kenya?</p><div class="quiz-options"><div class="quiz-option" onclick="selectAnswer(this, false)">A) France</div><div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">B) Britain</div><div class="quiz-option" onclick="selectAnswer(this, false)">C) Germany</div><div class="quiz-option" onclick="selectAnswer(this, false)">D) Portugal</div></div></div><button class="btn" onclick="completeLesson()">Complete ✓</button></div>` },
            4: { title: 'Independence Struggle', content: `<div class="lesson-content"><h2>Fighting for Freedom</h2><p>Mau Mau fighters and political leaders fought for independence.</p><div class="example-box">Heroes: Jomo Kenyatta, Dedan Kimathi</div></div><div class="quiz-section"><h2>✅ Quiz</h2><div class="quiz-question"><p><strong>Question:</strong> When did Kenya gain independence?</p><div class="quiz-options"><div class="quiz-option" onclick="selectAnswer(this, false)">A) 1945</div><div class="quiz-option" onclick="selectAnswer(this, false)">B) 1956</div><div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">C) 1963</div><div class="quiz-option" onclick="selectAnswer(this, false)">D) 1970</div></div></div><button class="btn" onclick="completeLesson()">Complete ✓</button></div>` },
            5: { title: 'Post-Independence Kenya', content: `<div class="lesson-content"><h2>Building the Nation</h2><p>Kenya became independent on December 12, 1963.</p><div class="example-box">Presidents: Jomo Kenyatta, Daniel arap Moi, Mwai Kibaki, Uhuru Kenyatta, William Ruto</div></div><div class="quiz-section"><h2>✅ Quiz</h2><div class="quiz-question"><p><strong>Question:</strong> Who was Kenya's first president?</p><div class="quiz-options"><div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">A) Jomo Kenyatta</div><div class="quiz-option" onclick="selectAnswer(this, false)">B) Daniel arap Moi</div><div class="quiz-option" onclick="selectAnswer(this, false)">C) Mwai Kibaki</div><div class="quiz-option" onclick="selectAnswer(this, false)">D) Tom Mboya</div></div></div><button class="btn" onclick="completeLesson()">Complete ✓</button></div>` },
            6: { title: 'Kenya Today', content: `<div class="lesson-content"><h2>Modern Kenya</h2><p>Kenya is a leading country in East Africa with a growing economy.</p><div class="example-box">Achievements: Technology hub, tourism, agriculture, sports</div></div><div class="quiz-section"><h2>✅ Quiz</h2><div class="quiz-question"><p><strong>Question:</strong> What is Kenya known for in technology?</p><div class="quiz-options"><div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">A) M-Pesa innovation</div><div class="quiz-option" onclick="selectAnswer(this, false)">B) Space program</div><div class="quiz-option" onclick="selectAnswer(this, false)">C) Nuclear power</div><div class="quiz-option" onclick="selectAnswer(this, false)">D) Robotics</div></div></div><button class="btn" onclick="completeLesson()">Complete ✓</button></div>` }
        }
    },
                    <div class="lesson-content">
                        <h2>📖 Early Communities in Kenya</h2>
                        <p>Before colonial times, Kenya was home to many different communities with rich cultures and traditions.</p>

                        <h2>📝 Major Language Groups</h2>
                        <p><strong>1. Bantu:</strong> Kikuyu, Luhya, Kamba, Mijikenda</p>
                        <p><strong>2. Nilotic:</strong> Luo, Maasai, Kalenjin, Turkana</p>
                        <p><strong>3. Cushitic:</strong> Somali, Borana, Rendille</p>

                        <div class="example-box">
                            <strong>Way of Life:</strong> Communities practiced farming, herding, fishing, hunting, and trade
                        </div>

                        <h2>🏘️ Social Organization</h2>
                        <p>Communities were organized into clans and age groups. Elders made important decisions.</p>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> Which language group do the Luo belong to?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" onclick="selectAnswer(this, false)">A) Bantu</div>
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">B) Nilotic</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">C) Cushitic</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) Semitic</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            }
        }
    },

    geography: {
        subject: 'Geography',
        lessons: {
            1: {
                title: 'Introduction to Geography',
                content: `
                    <div class="lesson-content">
                        <h2>📖 What is Geography?</h2>
                        <p>Geography is the study of places, the environment, and how people interact with their surroundings.</p>

                        <h2>📝 Two Main Branches</h2>
                        <p><strong>1. Physical Geography:</strong> Studies natural features like mountains, rivers, climate</p>
                        <div class="example-box">
                            <strong>Examples:</strong> Mt. Kenya, Lake Victoria, Rift Valley, rainfall patterns
                        </div>

                        <p><strong>2. Human Geography:</strong> Studies how people live and use the land</p>
                        <div class="example-box">
                            <strong>Examples:</strong> Cities, farms, roads, population distribution
                        </div>

                        <h2>🗺️ Why Study Geography?</h2>
                        <p>Geography helps us understand our world, make decisions about the environment, and plan for the future.</p>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> Which branch of geography studies rivers and mountains?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">A) Physical Geography</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">B) Human Geography</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">C) Economic Geography</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) Political Geography</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            },
            2: {
                title: 'Maps and Map Reading',
                content: `
                    <div class="lesson-content">
                        <h2>📖 Understanding Maps</h2>
                        <p>A map is a flat drawing that represents the Earth's surface from above.</p>

                        <h2>📝 Key Map Features</h2>
                        <p><strong>Title:</strong> Tells you what the map shows</p>
                        <p><strong>Scale:</strong> Ratio of map distance to real distance</p>
                        <p><strong>Legend/Key:</strong> Explains symbols used</p>
                        <p><strong>Compass Rose:</strong> Shows directions (N, S, E, W)</p>

                        <div class="example-box">
                            <strong>Map Scale Example:</strong><br>
                            1:50,000 means 1 cm on the map = 50,000 cm (500 m) on the ground
                        </div>

                        <h2>🧭 Grid References</h2>
                        <p>Maps use a grid (numbered lines) to pinpoint exact locations.</p>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> What does a map legend explain?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" onclick="selectAnswer(this, false)">A) The title</div>
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">B) The symbols used on the map</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">C) The scale</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) The date</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            },
            3: {
                title: 'Climate and Weather',
                content: `
                    <div class="lesson-content">
                        <h2>📖 Weather vs Climate</h2>
                        <p><strong>Weather:</strong> What the atmosphere is like right now (today's rain)</p>
                        <p><strong>Climate:</strong> The average weather over a long period (30+ years)</p>

                        <h2>📝 Kenya's Climate Zones</h2>
                        <p><strong>Tropical:</strong> Hot and humid (coastal areas)</p>
                        <p><strong>Semi-arid:</strong> Low rainfall (northern Kenya)</p>
                        <p><strong>Highland:</strong> Cool and wet (Central highlands)</p>

                        <div class="example-box">
                            <strong>Factors that affect climate:</strong><br>
                            • Distance from the equator<br>
                            • Altitude (height above sea level)<br>
                            • Distance from the ocean
                        </div>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> What is the difference between weather and climate?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">A) Weather is daily; climate is long-term average</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">B) They are the same thing</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">C) Climate is daily; weather is long-term</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) Weather only applies to rain</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            },
            4: {
                title: 'The Rift Valley and Landforms',
                content: `
                    <div class="lesson-content">
                        <h2>📖 Kenya's Major Landforms</h2>
                        <p>Kenya has diverse landforms shaped by geological forces over millions of years.</p>

                        <h2>📝 The Great Rift Valley</h2>
                        <p>A massive geological trench stretching 6,000 km from Syria to Mozambique, passing through Kenya.</p>
                        <div class="example-box">
                            <strong>Rift Valley Features in Kenya:</strong><br>
                            • Lakes: Nakuru, Naivasha, Baringo, Turkana<br>
                            • Volcanoes: Mt. Longonot, Menengai Crater<br>
                            • Hot springs: Olkaria
                        </div>

                        <h2>⛰️ Other Major Landforms</h2>
                        <p><strong>Mt. Kenya:</strong> Second highest peak in Africa (5,199m)</p>
                        <p><strong>Coastal Plain:</strong> Flat, low-lying area along the Indian Ocean</p>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> What is the height of Mt. Kenya?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" onclick="selectAnswer(this, false)">A) 4,000 m</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">B) 4,500 m</div>
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">C) 5,199 m</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) 5,895 m</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            },
            5: {
                title: 'Population and Settlement',
                content: `
                    <div class="lesson-content">
                        <h2>📖 Population Distribution</h2>
                        <p>Population distribution refers to how people are spread across an area.</p>

                        <h2>📝 Densely vs Sparsely Populated Areas</h2>
                        <p><strong>Densely populated:</strong> Many people per km² (Nairobi, Central Province)</p>
                        <p><strong>Sparsely populated:</strong> Few people per km² (Northern Kenya desert)</p>

                        <div class="example-box">
                            <strong>Factors attracting people to an area:</strong><br>
                            • Fertile soil for farming<br>
                            • Reliable rainfall<br>
                            • Good transport links<br>
                            • Employment opportunities
                        </div>

                        <h2>🏙️ Types of Settlement</h2>
                        <p><strong>Rural:</strong> Villages and farming communities</p>
                        <p><strong>Urban:</strong> Towns and cities</p>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> Which area of Kenya is most densely populated?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">A) Nairobi and Central Province</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">B) Northern Kenya</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">C) The coast</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) Turkana County</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            },
            6: {
                title: 'Natural Resources of Kenya',
                content: `
                    <div class="lesson-content">
                        <h2>📖 Kenya's Natural Resources</h2>
                        <p>Natural resources are materials found in nature that people use for economic and social benefit.</p>

                        <h2>📝 Types of Resources</h2>
                        <p><strong>Land:</strong> Used for farming, housing, and industry</p>
                        <p><strong>Water:</strong> Lakes, rivers (Tana, Athi), and groundwater</p>
                        <p><strong>Forests:</strong> Mt. Kenya, Mau, Kakamega Forest</p>
                        <p><strong>Wildlife:</strong> Supports a massive tourism industry</p>
                        <p><strong>Minerals:</strong> Soda ash (Magadi), gemstones, oil (Turkana)</p>

                        <div class="example-box">
                            <strong>Conservation is key:</strong> Overuse of natural resources leads to desertification, soil erosion, and loss of biodiversity.
                        </div>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> Where is soda ash mined in Kenya?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" onclick="selectAnswer(this, false)">A) Turkana</div>
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">B) Lake Magadi</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">C) Mombasa</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) Mt. Kenya</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            }
        }
    },

    business: {
        subject: 'Business Studies',
        lessons: {
            1: {
                title: 'Introduction to Business',
                content: `
                    <div class="lesson-content">
                        <h2>📖 What is Business?</h2>
                        <p>Business is any activity that involves providing goods or services to people in exchange for money.</p>

                        <h2>📝 Types of Businesses</h2>
                        <p><strong>1. Sole Proprietorship:</strong> Owned by one person</p>
                        <div class="example-box">
                            <strong>Example:</strong> A small shop, barbershop, or food kiosk
                        </div>

                        <p><strong>2. Partnership:</strong> Owned by two or more people</p>
                        <div class="example-box">
                            <strong>Example:</strong> Law firm, accounting firm
                        </div>

                        <p><strong>3. Company/Corporation:</strong> Owned by shareholders</p>
                        <div class="example-box">
                            <strong>Example:</strong> Safaricom, Equity Bank
                        </div>

                        <h2>💡 Why Start a Business?</h2>
                        <p>• Earn income<br>• Be your own boss<br>• Create jobs<br>• Solve problems in the community</p>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> A business owned by one person is called a:</p>
                            <div class="quiz-options">
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">A) Sole Proprietorship</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">B) Partnership</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">C) Corporation</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) Cooperative</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            },
            2: {
                title: 'Entrepreneurship',
                content: `
                    <div class="lesson-content">
                        <h2>📖 What is an Entrepreneur?</h2>
                        <p>An entrepreneur is a person who starts and runs a business, taking on financial risk in the hope of making a profit.</p>

                        <h2>📝 Qualities of a Successful Entrepreneur</h2>
                        <p>• <strong>Risk-taker:</strong> Willing to take calculated risks</p>
                        <p>• <strong>Creative:</strong> Comes up with new ideas</p>
                        <p>• <strong>Determined:</strong> Does not give up easily</p>
                        <p>• <strong>Leader:</strong> Can motivate and guide others</p>

                        <div class="example-box">
                            <strong>Kenyan Entrepreneurs to Know:</strong><br>
                            • Bob Collymore (Safaricom CEO)<br>
                            • Tabitha Karanja (Keroche Breweries)<br>
                            • Chris Kirubi (businessman & investor)
                        </div>

                        <h2>💡 Steps to Start a Business</h2>
                        <p>1. Identify a problem or need<br>2. Come up with a solution<br>3. Write a business plan<br>4. Get funding/capital<br>5. Launch and grow</p>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> Which quality is most important for an entrepreneur?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">A) Willingness to take risks</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">B) Being shy</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">C) Avoiding challenges</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) Having many employees</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            },
            3: {
                title: 'Supply, Demand & Pricing',
                content: `
                    <div class="lesson-content">
                        <h2>📖 How Markets Work</h2>
                        <p>Prices in a market are determined by supply and demand.</p>

                        <h2>📝 Demand</h2>
                        <p>The amount of a product consumers want to buy at a given price.</p>
                        <div class="example-box">
                            <strong>Rule:</strong> When price goes up, demand usually goes down.
                        </div>

                        <h2>📝 Supply</h2>
                        <p>The amount of a product sellers are willing to sell at a given price.</p>
                        <div class="example-box">
                            <strong>Rule:</strong> When price goes up, supply usually goes up.
                        </div>

                        <h2>⚖️ Equilibrium Price</h2>
                        <p>The price at which supply equals demand — the market is balanced.</p>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> When a product's price rises, what usually happens to demand?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" onclick="selectAnswer(this, false)">A) Demand rises</div>
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">B) Demand falls</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">C) Demand stays the same</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) Supply falls</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            },
            4: {
                title: 'Banking and Finance',
                content: `
                    <div class="lesson-content">
                        <h2>📖 Role of Banks</h2>
                        <p>Banks are financial institutions that accept deposits, lend money, and provide financial services.</p>

                        <h2>📝 Key Banking Services</h2>
                        <p><strong>Savings Account:</strong> Keeps money safe and earns interest</p>
                        <p><strong>Current Account:</strong> For day-to-day transactions</p>
                        <p><strong>Loans:</strong> Borrowed money repaid with interest</p>
                        <p><strong>Mobile Banking:</strong> M-Pesa, KCB M-Pesa, Equitel</p>

                        <div class="example-box">
                            <strong>M-Pesa revolutionized Kenya!</strong><br>
                            Launched by Safaricom in 2007, M-Pesa allows millions of Kenyans without bank accounts to send and receive money via mobile phone.
                        </div>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> In what year was M-Pesa launched in Kenya?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" onclick="selectAnswer(this, false)">A) 2003</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">B) 2005</div>
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">C) 2007</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) 2010</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            },
            5: {
                title: 'Marketing Basics',
                content: `
                    <div class="lesson-content">
                        <h2>📖 What is Marketing?</h2>
                        <p>Marketing is the process of identifying, anticipating, and satisfying customer needs profitably.</p>

                        <h2>📝 The 4 Ps of Marketing</h2>
                        <p><strong>Product:</strong> What you are selling</p>
                        <p><strong>Price:</strong> What you charge for it</p>
                        <p><strong>Place:</strong> Where/how you sell it</p>
                        <p><strong>Promotion:</strong> How you advertise it</p>

                        <div class="example-box">
                            <strong>Example:</strong> Selling mandazi<br>
                            • Product: Fresh mandazi<br>
                            • Price: Ksh 5 each<br>
                            • Place: School gate<br>
                            • Promotion: Word of mouth, social media
                        </div>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> Which of the 4 Ps refers to advertising?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" onclick="selectAnswer(this, false)">A) Product</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">B) Price</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">C) Place</div>
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">D) Promotion</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            },
            6: {
                title: 'Accounting and Bookkeeping',
                content: `
                    <div class="lesson-content">
                        <h2>📖 Why Keep Records?</h2>
                        <p>Every business must keep financial records to track income, expenses, and profit.</p>

                        <h2>📝 Key Terms</h2>
                        <p><strong>Revenue/Income:</strong> Money received from selling goods/services</p>
                        <p><strong>Expenses/Costs:</strong> Money spent to run the business</p>
                        <p><strong>Profit:</strong> Revenue minus Expenses</p>
                        <p><strong>Loss:</strong> When expenses exceed revenue</p>

                        <div class="example-box">
                            <strong>Simple Profit Calculation:</strong><br>
                            Revenue: Ksh 10,000<br>
                            Expenses: Ksh 7,000<br>
                            <strong>Profit = Ksh 3,000</strong>
                        </div>

                        <h2>📒 The Cash Book</h2>
                        <p>Records all money coming in (receipts) and going out (payments).</p>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> If revenue is Ksh 15,000 and expenses are Ksh 9,000, what is the profit?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" onclick="selectAnswer(this, false)">A) Ksh 24,000</div>
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">B) Ksh 6,000</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">C) Ksh 9,000</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) Ksh 15,000</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            }
        }
    },

    agriculture: {
        subject: 'Agriculture',
        lessons: {
            1: {
                title: 'Introduction to Agriculture',
                content: `
                    <div class="lesson-content">
                        <h2>📖 What is Agriculture?</h2>
                        <p>Agriculture is the practice of farming - growing crops and raising animals for food, fiber, and other products.</p>

                        <h2>📝 Types of Agriculture</h2>
                        <p><strong>1. Crop Farming:</strong> Growing plants for food</p>
                        <div class="example-box">
                            <strong>Examples in Kenya:</strong> Maize, wheat, tea, coffee, sugarcane, vegetables
                        </div>

                        <p><strong>2. Livestock Farming:</strong> Raising animals</p>
                        <div class="example-box">
                            <strong>Examples:</strong> Cattle, goats, sheep, chickens, pigs
                        </div>

                        <p><strong>3. Mixed Farming:</strong> Both crops and animals on the same farm</p>

                        <h2>🌾 Why is Agriculture Important?</h2>
                        <p>• Provides food for the population<br>• Creates jobs<br>• Earns foreign exchange<br>• Provides raw materials for industries</p>
                    </div>

                    <div class="quiz-section">
                        <h2>✅ Quick Quiz</h2>
                        <div class="quiz-question">
                            <p><strong>Question:</strong> Which crop is a major cash crop in Kenya?</p>
                            <div class="quiz-options">
                                <div class="quiz-option" onclick="selectAnswer(this, false)">A) Maize</div>
                                <div class="quiz-option" data-correct="true" onclick="selectAnswer(this, true)">B) Tea</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">C) Potatoes</div>
                                <div class="quiz-option" onclick="selectAnswer(this, false)">D) Beans</div>
                            </div>
                        </div>
                        <button class="btn" onclick="completeLesson()">Complete Lesson ✓</button>
                    </div>
                `
            }
        }
    }
};

// Function to get lesson content
function getLessonContent(subject, lessonNum) {
    const subjectData = LESSONS[subject];
    if (!subjectData) return null;
    
    const lesson = subjectData.lessons[lessonNum];
    if (!lesson) return null;

    return {
        subject: subjectData.subject,
        title: lesson.title,
        content: lesson.content
    };
}
