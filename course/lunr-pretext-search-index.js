var ptx_lunr_search_style = "textbook";
var ptx_lunr_docs = [
{
  "id": "course-details",
  "level": "1",
  "url": "course-details.html",
  "type": "Section",
  "number": "0.1",
  "title": "Course Details",
  "body": " Course Details    Course Calendar       Course Information  This is the course information Math 2413-TR02S for Spring 2027.    Instructor  Cory Wilson    Office & Email  SEM 2B6(B) | email here     Student Hours  See Moodle    Class Meets  TR 11:00pm - 12:15pm, 2C4        "
},
{
  "id": "sec-course-information-2",
  "level": "2",
  "url": "course-details.html#sec-course-information-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Math 2413-TR02S "
},
{
  "id": "learning-objectives",
  "level": "1",
  "url": "learning-objectives.html",
  "type": "Section",
  "number": "0.2",
  "title": "Learning Objectives",
  "body": " Learning Objectives     FO1  I can determine if a function or family of functions is a solution to a given differential equation, classify a differential equation as linear or nonlinear, and identify its order.    FO2  I can determine when to use separation of variables to solve a first-order differential equation and appropriately apply the technique to find a solution.    FO3  I can use the Laplace transform to solve first-order, linear differential equations with or without forcing terms.    FO4  I can use a slope field to analyze the behaviors of solutions to a first-order differential equation.    FO5  I can determine the equilibrium solutions of autonomous differential equations and use a phase line (and associated terminology) to describe their behavior.    FO6  I can solve applied problems resulting from first-order differential equations.      SO1  I can solve linear, homogenous differential equations of any order.    SO2  I can solve linear, nonhomogeneous differential equations of any order.    SO3  I can use the Laplace transform to solve second-order, linear differential equations.    SO4  I can use the Laplace transform to solve differential equations involving unit step or impulse functions.    SO5  I can use the Laplace transform to compute the convolution of two functions.    SO6  I can solve applied problems resulting from second-order differential equations.      SD1  I can use matrix algebra to compute linear combinations, products of matrices, and determinants of matrices, as well as determine when these are not possible.    SD2  I can find the eigenvalues and eigenvectors for a 2x2 matrix, and determine when any two vectors are linearly independent.    SD3  I can solve a system of differential equations with complex or distinct real eigenvalues.    SD4  I can solve a system of differential equations with repeated real eigenvalues.    SD5  I can describe the qualitative behavior of a system of differential equations by analyzing its phase plane.     "
},
{
  "id": "fo1",
  "level": "1",
  "url": "fo1.html",
  "type": "Section",
  "number": "1.1",
  "title": "FO1: Solutions to Differential Equations",
  "body": " FO1: Solutions to Differential Equations     I can determine if a function or family of functions is a solution to a given differential equation, classify a differential equation as linear or nonlinear, and identify its order.      What Is a Differential Equation?   (Ordinary\/Partial) Differential Equation  differential equation (ordinary)  differential equation (partial)   A differential equation is an equation which relates a function to its derivatives. There are two kinds of differential equations: ordinary differential equations (ODEs) and partial differential equations (PDEs).  In this course, we will restrict our focus to ordinary differential equations.      An example of an ordinary differential equation is the familiar which asks the question: \"What function y(x) has a derivative equal to 2x?\" The solution to this differential equation is the family of functions where C is an arbitrary constant. We can check that this is a solution by differentiating; , so we have have satisfied the condition stated by the differential equation.      Other examples of ordinary differential equations are         Below are examples of partial differential equations:  The wave equation:   The heat equation:       Testing Solutions to ODEs   Solution to a Differential Equation  differential equation (solution to)   A solution to a differential equation is a function which satisfies the rules imposed by the equation.      The family of functions are solutions to the differential equation because      Exponential Growth   The family is a solution to the differential equation for some constant because and . Setting , we have .  This differential equation models exponential growth . In reality, few things grow exponentially due to constraints in the environment. Despite its lack of realism, we can use the exponential growth equation to help build other, more useful models.      The acceleration of an object in free-fall is given by where is the gravitational constant. Find its position function, knowing that m and m\/s.  You likely would have encountered this kind of problem when learning integration\/antiderivatives; the solution requires integrating acceleration to find velocity and then using velocity to find position. First, we have Since , we have and . Next, we integrate again to find position: Since , we have and .      Show that the family is is a solution to the differential equation       For the differential equation Show that the families and are both solutions to the ODE. Is a solution as well?      Let , , and . Show that each of these functions is a solution to the differential equation What about ?     Principle of Superposition  principle of superposition   Linear combinations of solutions to a differential equation are also solutions to the same differential equation.      Classifying Differential Equations   Linear\/Nonlinear Differential Equations  differential equations (linear)  differential equations (nonlinear)   A differential equation is linear if it can be written in the form where the coefficients and depend only on the independent variable . Otherwise, the differential equation is nonlinear .     Order of a Differential Equation  differential equation (order)   The order of a differential equation is the order of the highest derivative in the equation.     (Non)Homogeneous Differential Equation  differential equation (homogeneous)  differential equation (nonhomogeneous)   A differential equation is homogeneous if all terms depend on the dependent variable, i.e. if no term is a function of the independent variable alone. Otherwise the equation is nonhomogeneous .     A homogeneous, linear ODE can always be put into the form      The equation has order 3, is linear, and homogeneous. However, is nonhomogeneous.      Determine the order, linearity status, and homogeneity status of the following ODEs:                      "
},
{
  "id": "fo1-2",
  "level": "2",
  "url": "fo1.html#fo1-2",
  "type": "Objectives",
  "number": "1.1",
  "title": "",
  "body": "   I can determine if a function or family of functions is a solution to a given differential equation, classify a differential equation as linear or nonlinear, and identify its order.    "
},
{
  "id": "def-ode-pde",
  "level": "2",
  "url": "fo1.html#def-ode-pde",
  "type": "Definition",
  "number": "1.1.1",
  "title": "(Ordinary\/Partial) Differential Equation.",
  "body": " (Ordinary\/Partial) Differential Equation  differential equation (ordinary)  differential equation (partial)   A differential equation is an equation which relates a function to its derivatives. There are two kinds of differential equations: ordinary differential equations (ODEs) and partial differential equations (PDEs).  In this course, we will restrict our focus to ordinary differential equations.   "
},
{
  "id": "sec-ode-what-is-3",
  "level": "2",
  "url": "fo1.html#sec-ode-what-is-3",
  "type": "Example",
  "number": "1.1.2",
  "title": "",
  "body": "  An example of an ordinary differential equation is the familiar which asks the question: \"What function y(x) has a derivative equal to 2x?\" The solution to this differential equation is the family of functions where C is an arbitrary constant. We can check that this is a solution by differentiating; , so we have have satisfied the condition stated by the differential equation.   "
},
{
  "id": "sec-ode-what-is-4",
  "level": "2",
  "url": "fo1.html#sec-ode-what-is-4",
  "type": "Example",
  "number": "1.1.3",
  "title": "",
  "body": "  Other examples of ordinary differential equations are      "
},
{
  "id": "sec-ode-what-is-5",
  "level": "2",
  "url": "fo1.html#sec-ode-what-is-5",
  "type": "Example",
  "number": "1.1.4",
  "title": "",
  "body": "  Below are examples of partial differential equations:  The wave equation:   The heat equation:    "
},
{
  "id": "def-solution-to-de",
  "level": "2",
  "url": "fo1.html#def-solution-to-de",
  "type": "Definition",
  "number": "1.1.5",
  "title": "Solution to a Differential Equation.",
  "body": " Solution to a Differential Equation  differential equation (solution to)   A solution to a differential equation is a function which satisfies the rules imposed by the equation.   "
},
{
  "id": "sec-ode-solutions-to-3",
  "level": "2",
  "url": "fo1.html#sec-ode-solutions-to-3",
  "type": "Example",
  "number": "1.1.6",
  "title": "",
  "body": "  The family of functions are solutions to the differential equation because    "
},
{
  "id": "exponential-growth-intro",
  "level": "2",
  "url": "fo1.html#exponential-growth-intro",
  "type": "Example",
  "number": "1.1.7",
  "title": "Exponential Growth.",
  "body": " Exponential Growth   The family is a solution to the differential equation for some constant because and . Setting , we have .  This differential equation models exponential growth . In reality, few things grow exponentially due to constraints in the environment. Despite its lack of realism, we can use the exponential growth equation to help build other, more useful models.   "
},
{
  "id": "sec-ode-solutions-to-5",
  "level": "2",
  "url": "fo1.html#sec-ode-solutions-to-5",
  "type": "Example",
  "number": "1.1.8",
  "title": "",
  "body": "  The acceleration of an object in free-fall is given by where is the gravitational constant. Find its position function, knowing that m and m\/s.  You likely would have encountered this kind of problem when learning integration\/antiderivatives; the solution requires integrating acceleration to find velocity and then using velocity to find position. First, we have Since , we have and . Next, we integrate again to find position: Since , we have and .   "
},
{
  "id": "sec-ode-solutions-to-6",
  "level": "2",
  "url": "fo1.html#sec-ode-solutions-to-6",
  "type": "Checkpoint",
  "number": "1.1.9",
  "title": "",
  "body": "  Show that the family is is a solution to the differential equation    "
},
{
  "id": "sec-ode-solutions-to-7",
  "level": "2",
  "url": "fo1.html#sec-ode-solutions-to-7",
  "type": "Checkpoint",
  "number": "1.1.10",
  "title": "",
  "body": "  For the differential equation Show that the families and are both solutions to the ODE. Is a solution as well?   "
},
{
  "id": "sec-ode-solutions-to-8",
  "level": "2",
  "url": "fo1.html#sec-ode-solutions-to-8",
  "type": "Checkpoint",
  "number": "1.1.11",
  "title": "",
  "body": "  Let , , and . Show that each of these functions is a solution to the differential equation What about ?   "
},
{
  "id": "thm-linear-combinations-odes-solution",
  "level": "2",
  "url": "fo1.html#thm-linear-combinations-odes-solution",
  "type": "Theorem",
  "number": "1.1.12",
  "title": "Principle of Superposition.",
  "body": " Principle of Superposition  principle of superposition   Linear combinations of solutions to a differential equation are also solutions to the same differential equation.   "
},
{
  "id": "def-linear-nonlinear-odes",
  "level": "2",
  "url": "fo1.html#def-linear-nonlinear-odes",
  "type": "Definition",
  "number": "1.1.13",
  "title": "Linear\/Nonlinear Differential Equations.",
  "body": " Linear\/Nonlinear Differential Equations  differential equations (linear)  differential equations (nonlinear)   A differential equation is linear if it can be written in the form where the coefficients and depend only on the independent variable . Otherwise, the differential equation is nonlinear .   "
},
{
  "id": "def-order-ode",
  "level": "2",
  "url": "fo1.html#def-order-ode",
  "type": "Definition",
  "number": "1.1.14",
  "title": "Order of a Differential Equation.",
  "body": " Order of a Differential Equation  differential equation (order)   The order of a differential equation is the order of the highest derivative in the equation.   "
},
{
  "id": "def-homogeneous-nonhomogeneous-ode",
  "level": "2",
  "url": "fo1.html#def-homogeneous-nonhomogeneous-ode",
  "type": "Definition",
  "number": "1.1.15",
  "title": "(Non)Homogeneous Differential Equation.",
  "body": " (Non)Homogeneous Differential Equation  differential equation (homogeneous)  differential equation (nonhomogeneous)   A differential equation is homogeneous if all terms depend on the dependent variable, i.e. if no term is a function of the independent variable alone. Otherwise the equation is nonhomogeneous .   "
},
{
  "id": "sec-ode-classifying-5",
  "level": "2",
  "url": "fo1.html#sec-ode-classifying-5",
  "type": "Note",
  "number": "1.1.16",
  "title": "",
  "body": " A homogeneous, linear ODE can always be put into the form   "
},
{
  "id": "sec-ode-classifying-6",
  "level": "2",
  "url": "fo1.html#sec-ode-classifying-6",
  "type": "Example",
  "number": "1.1.17",
  "title": "",
  "body": "  The equation has order 3, is linear, and homogeneous. However, is nonhomogeneous.   "
},
{
  "id": "sec-ode-classifying-7",
  "level": "2",
  "url": "fo1.html#sec-ode-classifying-7",
  "type": "Checkpoint",
  "number": "1.1.18",
  "title": "",
  "body": "  Determine the order, linearity status, and homogeneity status of the following ODEs:                    "
},
{
  "id": "fo2",
  "level": "1",
  "url": "fo2.html",
  "type": "Section",
  "number": "1.2",
  "title": "FO2: Separation of Variables",
  "body": " FO2: Separation of Variables     I can determine when to use separation of variables to solve a first-order differential equation and appropriately apply the technique to find a solution.      Separation of Variables   Separable Differential Equation  separable differential equation  differential equation (separable)   A differential equation is said to be separable if it can be written in the form   Alternately, one can write a separable equation as where .      The equation is separable because we can write it as To solve it, we integrate both sides:       For the following ODEs, determine if it is separable. If it is, find the general solution. If it isn't, explain why.         with                    Applications of Separation of Variables   Exponential Growth\/Decay   Exponential growth, introduced in , is derived from a separable equation. We assume that growth of a population (bacteria, rabbits, etc.) is proportional to its population at time . Because growth describes a rate of change, we have Separation of variables shows that or If , we say that the population is experiencing growth; if , the population experiences decay.      The mean half-life of a prescription drug is 12.5 hours. Find the constant of proportionality for the drug.     Logistic Growth\/Decay   Exponential growth is not realistic for most population situations. Environmental constraints such as access to food, shelter, etc. will naturally limit the rate of population growth.  Let's make the assumption that the rate of change of population is positive until a certain value is reached; call that number . After the population reaches , the growth rate becomes negative (note: not the population , its growth rate). Based on these assumptions, we modify the exponential growth equation by multiplying by a function : What does look like? When is smaller than , we want to be close to 1; when , we want . After some experimentation, we might settle on . In particular, this tells us that when , there is zero population growth, which makes sense based on our assumptions.  Now we have which is a separable equation. You should check (this requires partial fraction decomposition, some log rules, and algebra) that the solution is given by here is called the carrying capacity of the population\/system.     Newton's Law of Cooling   Consider an object taken from a hotter environment and placed in a cooler one. We might assume that it cools in a way that is proportional the difference of its temperature and the temperature of the cooler environment. This results in the following differential equation: where is the temperature of the object, is a proportionality constant, and is the ambient temperature. This is a separable equation and results in the solution       Starbucks' tea is poured from a machine which dispenses water at approximately . You really don't want to drink basically boiling water, so you wait until it cools down to about . How long should you wait to drink the tea if the ambient temperature is ?     "
},
{
  "id": "fo2-2",
  "level": "2",
  "url": "fo2.html#fo2-2",
  "type": "Objectives",
  "number": "1.2",
  "title": "",
  "body": "   I can determine when to use separation of variables to solve a first-order differential equation and appropriately apply the technique to find a solution.    "
},
{
  "id": "def-separable-ode",
  "level": "2",
  "url": "fo2.html#def-separable-ode",
  "type": "Definition",
  "number": "1.2.1",
  "title": "Separable Differential Equation.",
  "body": " Separable Differential Equation  separable differential equation  differential equation (separable)   A differential equation is said to be separable if it can be written in the form   Alternately, one can write a separable equation as where .   "
},
{
  "id": "sec-separation-of-variables-intro-3",
  "level": "2",
  "url": "fo2.html#sec-separation-of-variables-intro-3",
  "type": "Example",
  "number": "1.2.2",
  "title": "",
  "body": "  The equation is separable because we can write it as To solve it, we integrate both sides:    "
},
{
  "id": "sec-separation-of-variables-intro-4",
  "level": "2",
  "url": "fo2.html#sec-separation-of-variables-intro-4",
  "type": "Checkpoint",
  "number": "1.2.3",
  "title": "",
  "body": "  For the following ODEs, determine if it is separable. If it is, find the general solution. If it isn't, explain why.         with                 "
},
{
  "id": "exponential-growth-proof",
  "level": "2",
  "url": "fo2.html#exponential-growth-proof",
  "type": "Example",
  "number": "1.2.4",
  "title": "Exponential Growth\/Decay.",
  "body": " Exponential Growth\/Decay   Exponential growth, introduced in , is derived from a separable equation. We assume that growth of a population (bacteria, rabbits, etc.) is proportional to its population at time . Because growth describes a rate of change, we have Separation of variables shows that or If , we say that the population is experiencing growth; if , the population experiences decay.   "
},
{
  "id": "sec-separation-of-variables-applications-3",
  "level": "2",
  "url": "fo2.html#sec-separation-of-variables-applications-3",
  "type": "Checkpoint",
  "number": "1.2.5",
  "title": "",
  "body": "  The mean half-life of a prescription drug is 12.5 hours. Find the constant of proportionality for the drug.   "
},
{
  "id": "logistic-growth",
  "level": "2",
  "url": "fo2.html#logistic-growth",
  "type": "Example",
  "number": "1.2.6",
  "title": "Logistic Growth\/Decay.",
  "body": " Logistic Growth\/Decay   Exponential growth is not realistic for most population situations. Environmental constraints such as access to food, shelter, etc. will naturally limit the rate of population growth.  Let's make the assumption that the rate of change of population is positive until a certain value is reached; call that number . After the population reaches , the growth rate becomes negative (note: not the population , its growth rate). Based on these assumptions, we modify the exponential growth equation by multiplying by a function : What does look like? When is smaller than , we want to be close to 1; when , we want . After some experimentation, we might settle on . In particular, this tells us that when , there is zero population growth, which makes sense based on our assumptions.  Now we have which is a separable equation. You should check (this requires partial fraction decomposition, some log rules, and algebra) that the solution is given by here is called the carrying capacity of the population\/system.   "
},
{
  "id": "newtons-law-cooling",
  "level": "2",
  "url": "fo2.html#newtons-law-cooling",
  "type": "Example",
  "number": "1.2.7",
  "title": "Newton’s Law of Cooling.",
  "body": " Newton's Law of Cooling   Consider an object taken from a hotter environment and placed in a cooler one. We might assume that it cools in a way that is proportional the difference of its temperature and the temperature of the cooler environment. This results in the following differential equation: where is the temperature of the object, is a proportionality constant, and is the ambient temperature. This is a separable equation and results in the solution    "
},
{
  "id": "sec-separation-of-variables-applications-6",
  "level": "2",
  "url": "fo2.html#sec-separation-of-variables-applications-6",
  "type": "Checkpoint",
  "number": "1.2.8",
  "title": "",
  "body": "  Starbucks' tea is poured from a machine which dispenses water at approximately . You really don't want to drink basically boiling water, so you wait until it cools down to about . How long should you wait to drink the tea if the ambient temperature is ?   "
},
{
  "id": "fo3",
  "level": "1",
  "url": "fo3.html",
  "type": "Section",
  "number": "1.3",
  "title": "FO3: The Laplace Transform (First-Order Equations)",
  "body": " FO3: The Laplace Transform (First-Order Equations)     I can use the Laplace transform to solve first-order, linear differential equations with or without forcing terms.      The Laplace Transform   The Laplace Transform  Laplace transform   For a function which satisfies the condition for some constants . Then, we define the Laplace transform of to be      Inverse Laplace Transform  Laplace transform (inverse)   The inverse Laplace transform of a function is the function whose Laplace transform is , i.e the inverse Laplace transform undoes the Laplace transform.      The Laplace transform of a constant function is computed below: So       The inverse Laplace transform of the function is .      Show that for , . You will need to use integration by parts:       Show that for (where is constant), What condition(s) on must be considered in order for the Laplace transform to exist?     Table of Laplace Transforms (First)       1 ,    ,    , ,    ,    ,    ,    ,    ,    ,    ,    , ,        Properties of the Laplace Transform   The Laplace Transform Is Linear   Let be two functions with Laplace transforms and , respectively. Let be constants. Then,       Convince yourself why this is true- think about the definition of the transform.      Solving First Order Equations with the Laplace Transform    We can compute the Laplace transform of a derivative. Consider a function and its derivative, . We can use integration by parts to find : So, taking the Laplace transform of a derivative requires the knowledge of the initial value of the function .      Let and ; to find , we know that But we also know that from , so we have or so that Using to find the inverse transform, we get which is what we would have gotten if we solved the initial value problem using the techniques we already know.     Solving First-Order ODEs with the Laplace Transform  To solve a differential equation of the form ,   Compute the transform of the left hand side    Find the transform of the right hand side    Solve for     Use algebra to rewrite the right hand side so that you can apply the inverse transform from .        Suppose we wish to solve the initial value problem using the Laplace transform.  Begin by taking the transform of both sides. and So all together, the transformed equation is   Rearranging to solve for , we have The first term requires partial fraction decomposition. Write it as Now, from which we get the system and the solutions of , and . This gives   To use the inverse transform, we need to write each term on the right hand side in a way which is consistent with . First, Now applying the inverse transform to each term gives us   We could have used the integrating factor instead of the Laplace transform; this would be a good place to practice that technique.      Show that the solution to the IVP is given by      "
},
{
  "id": "fo3-2",
  "level": "2",
  "url": "fo3.html#fo3-2",
  "type": "Objectives",
  "number": "1.3",
  "title": "",
  "body": "   I can use the Laplace transform to solve first-order, linear differential equations with or without forcing terms.    "
},
{
  "id": "def-laplace-transform",
  "level": "2",
  "url": "fo3.html#def-laplace-transform",
  "type": "Definition",
  "number": "1.3.1",
  "title": "The Laplace Transform.",
  "body": " The Laplace Transform  Laplace transform   For a function which satisfies the condition for some constants . Then, we define the Laplace transform of to be    "
},
{
  "id": "def-inverse-laplace-transform",
  "level": "2",
  "url": "fo3.html#def-inverse-laplace-transform",
  "type": "Definition",
  "number": "1.3.2",
  "title": "Inverse Laplace Transform.",
  "body": " Inverse Laplace Transform  Laplace transform (inverse)   The inverse Laplace transform of a function is the function whose Laplace transform is , i.e the inverse Laplace transform undoes the Laplace transform.   "
},
{
  "id": "sec-laplace-transform-intro-4",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-intro-4",
  "type": "Example",
  "number": "1.3.3",
  "title": "",
  "body": "  The Laplace transform of a constant function is computed below: So    "
},
{
  "id": "sec-laplace-transform-intro-5",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-intro-5",
  "type": "Example",
  "number": "1.3.4",
  "title": "",
  "body": "  The inverse Laplace transform of the function is .   "
},
{
  "id": "sec-laplace-transform-intro-6",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-intro-6",
  "type": "Checkpoint",
  "number": "1.3.5",
  "title": "",
  "body": "  Show that for , . You will need to use integration by parts:    "
},
{
  "id": "sec-laplace-transform-intro-7",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-intro-7",
  "type": "Checkpoint",
  "number": "1.3.6",
  "title": "",
  "body": "  Show that for (where is constant), What condition(s) on must be considered in order for the Laplace transform to exist?   "
},
{
  "id": "table-laplace-transforms-first",
  "level": "2",
  "url": "fo3.html#table-laplace-transforms-first",
  "type": "Table",
  "number": "1.3.7",
  "title": "Table of Laplace Transforms (First)",
  "body": " Table of Laplace Transforms (First)       1 ,    ,    , ,    ,    ,    ,    ,    ,    ,    ,    , ,     "
},
{
  "id": "thm-laplace-transform-linear",
  "level": "2",
  "url": "fo3.html#thm-laplace-transform-linear",
  "type": "Theorem",
  "number": "1.3.8",
  "title": "The Laplace Transform Is Linear.",
  "body": " The Laplace Transform Is Linear   Let be two functions with Laplace transforms and , respectively. Let be constants. Then,    "
},
{
  "id": "sec-laplace-transform-properties-3",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-properties-3",
  "type": "Checkpoint",
  "number": "1.3.9",
  "title": "",
  "body": "  Convince yourself why this is true- think about the definition of the transform.   "
},
{
  "id": "sec-laplace-transform-solving-first-order-2",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-solving-first-order-2",
  "type": "Example",
  "number": "1.3.10",
  "title": "",
  "body": "  We can compute the Laplace transform of a derivative. Consider a function and its derivative, . We can use integration by parts to find : So, taking the Laplace transform of a derivative requires the knowledge of the initial value of the function .   "
},
{
  "id": "sec-laplace-transform-solving-first-order-3",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-solving-first-order-3",
  "type": "Example",
  "number": "1.3.11",
  "title": "",
  "body": "  Let and ; to find , we know that But we also know that from , so we have or so that Using to find the inverse transform, we get which is what we would have gotten if we solved the initial value problem using the techniques we already know.   "
},
{
  "id": "sec-laplace-transform-solving-first-order-5",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-solving-first-order-5",
  "type": "Example",
  "number": "1.3.12",
  "title": "",
  "body": "  Suppose we wish to solve the initial value problem using the Laplace transform.  Begin by taking the transform of both sides. and So all together, the transformed equation is   Rearranging to solve for , we have The first term requires partial fraction decomposition. Write it as Now, from which we get the system and the solutions of , and . This gives   To use the inverse transform, we need to write each term on the right hand side in a way which is consistent with . First, Now applying the inverse transform to each term gives us   We could have used the integrating factor instead of the Laplace transform; this would be a good place to practice that technique.   "
},
{
  "id": "sec-laplace-transform-solving-first-order-6",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-solving-first-order-6",
  "type": "Checkpoint",
  "number": "1.3.13",
  "title": "",
  "body": "  Show that the solution to the IVP is given by    "
},
{
  "id": "fo4",
  "level": "1",
  "url": "fo4.html",
  "type": "Section",
  "number": "1.4",
  "title": "FO4: Slope Fields",
  "body": " FO4: Slope Fields     I can use a slope field to analyze the behaviors of solutions to a differential equation.      Slope Field  slope field   For a differential equation of the form , its slope field is the collection of lines of slopes to solution curves at various points in the plane.      The slope field for the differential equation is given below, along with three solution curves.      f(x,y) = 3*x^2 -5        x    y(x)   gap = 1          The slope field of , along with three solutions   This is separable, and we get the family of solutions , which aligns well with the images in the graph above. The different curves drawn correspond to different initial values of the function.      Slope fields can be used to analyze the qualitative behavior of solutions to functions. Take for example the differential equation This is neither linear nor separable, so we can't solve it using any known techniques. The slope field can help us determine the long-term behavior of the ODE.      f(t,y) = t - y^2        t    y(t)   gap = 1          The slope field of       Below is the slope field for the differential equation .      f(t,y) = t - 2*t*y        t    x(t)   gap = 1          The slope field of .      Describe the behavior of the solution when .    The equation is separable. Determine the solution and compare the behaviors.       "
},
{
  "id": "fo4-2",
  "level": "2",
  "url": "fo4.html#fo4-2",
  "type": "Objectives",
  "number": "1.4",
  "title": "",
  "body": "   I can use a slope field to analyze the behaviors of solutions to a differential equation.    "
},
{
  "id": "def-slope-field",
  "level": "2",
  "url": "fo4.html#def-slope-field",
  "type": "Definition",
  "number": "1.4.1",
  "title": "Slope Field.",
  "body": " Slope Field  slope field   For a differential equation of the form , its slope field is the collection of lines of slopes to solution curves at various points in the plane.   "
},
{
  "id": "fo4-4",
  "level": "2",
  "url": "fo4.html#fo4-4",
  "type": "Example",
  "number": "1.4.2",
  "title": "",
  "body": "  The slope field for the differential equation is given below, along with three solution curves.      f(x,y) = 3*x^2 -5        x    y(x)   gap = 1          The slope field of , along with three solutions   This is separable, and we get the family of solutions , which aligns well with the images in the graph above. The different curves drawn correspond to different initial values of the function.   "
},
{
  "id": "fo4-5",
  "level": "2",
  "url": "fo4.html#fo4-5",
  "type": "Example",
  "number": "1.4.4",
  "title": "",
  "body": "  Slope fields can be used to analyze the qualitative behavior of solutions to functions. Take for example the differential equation This is neither linear nor separable, so we can't solve it using any known techniques. The slope field can help us determine the long-term behavior of the ODE.      f(t,y) = t - y^2        t    y(t)   gap = 1          The slope field of    "
},
{
  "id": "fo4-6",
  "level": "2",
  "url": "fo4.html#fo4-6",
  "type": "Checkpoint",
  "number": "1.4.6",
  "title": "",
  "body": "  Below is the slope field for the differential equation .      f(t,y) = t - 2*t*y        t    x(t)   gap = 1          The slope field of .      Describe the behavior of the solution when .    The equation is separable. Determine the solution and compare the behaviors.      "
},
{
  "id": "fo5",
  "level": "1",
  "url": "fo5.html",
  "type": "Section",
  "number": "1.5",
  "title": "FO5: Equilibrium Points &amp; Autonomous Equations",
  "body": " FO5: Equilibrium Points & Autonomous Equations     I can determine the equilibrium solutions of autonomous differential equations and use a phase line (and associated terminology) to describe their behavior.      Autonomous Equations   Autonomous Equation  autonomous equation   A differential equation is said to be autonomous if it can be written in the form That is, the differential equation does not depend on the independent variable.     Solving Autonomous Equations  All autonomous equations are separable, and so can be solved using that technique; not all will result in closed-form solutions.     Autonomous equations have particularly nice slope fields.  Consider the differential equation This is of the form given by , so we should expect solutions to look like logistic functions. Indeed, solving results in for some constant . The resulting slope field takes the form below.      f(x,y) = 0.1*y*(5-y)        x    y(x)   gap = 1                 The slope field for the equation .   The blue solution curves correspond to initial values for which the solution is bounded below by 0 and grows to the carrying capacity of the system; the red solution curves show initial values below zero, and the green solution curves show initial values above .  Note the horizontal lines which create asymptotes for the solution curves. We call these output values equilibrium solutions       Equilibrium Solutions & Phase Lines   Equilibrium Solution  equilibrium solution (autonomous equation)   An equilibrium solution for an autonomous ODE occurs when       In , we see from that there are two equilibrium solutions: and .  If we assume that the example describes the growth of a population, then the equilibrium solutions are communicating the carrying capacity of the population ( ) and the zero-population point ( ).  For initial values within the interval , we see population growth to the equilibrium point; for initial values outside of the equilibrium solutions, we see either a tendency away from (initial conditions below 0) or toward (initial conditions above 5) the equilibrium solutions. Physically, the first set of initial conditions don't make sense in a population context, but the second set of initial conditions demonstrate that when population is above the carrying capacity, it will always tend back toward the carrying capacity of the system.     When analyzing the qualitative behavior of autonomous differential equations, we can use a phase line or phase diagram to capture the entirety of the behavior without sketching the slope field.    Phase Line\/Phase Diagram  phase line  phase diagram   For an autonomous differential equation, the phase line or phase diagram for the differential equation is a diagram which captures the long-term behavior, drawn in the form of a line.      Again drawing on , from the slope field in , we note that initial conditions above the carrying capacity result in solutions tending down toward the carrying capacity, while those below the zero-point tend toward .  To draw the phase line, draw a line (traditionally vertical, but horizontal communicates the same idea) with the equilibrium points marked.  Then, use the information given to draw arrows in the segments created to indicate the direction of flow of the solutions.  The phase line for is shown below.          y(x) = 5  y(x) = 0      The phase line for the solutions to the equation      Source\/Sink\/Node  source  sink  node   An equilibrium solution is said to be a source if solution curves nearby tend away from the equilibrium solution.  An equilibrium solution is said to be a sink if solution curves nearby tend toward the equilibrium solution.  An equilibrium solution is said to be a node if it exhibits both source and sink behavior.      For and , the equilibrium solution is a sink because the solutions on either side tend toward 5; on the other hand, is a source because the solutions on either side tend away from 0.      For each differential equation below, draw the phase line and classify each equilibrium solution as a sink, source, or node.                             "
},
{
  "id": "fo5-2",
  "level": "2",
  "url": "fo5.html#fo5-2",
  "type": "Objectives",
  "number": "1.5",
  "title": "",
  "body": "   I can determine the equilibrium solutions of autonomous differential equations and use a phase line (and associated terminology) to describe their behavior.    "
},
{
  "id": "def-autonomous-equation",
  "level": "2",
  "url": "fo5.html#def-autonomous-equation",
  "type": "Definition",
  "number": "1.5.1",
  "title": "Autonomous Equation.",
  "body": " Autonomous Equation  autonomous equation   A differential equation is said to be autonomous if it can be written in the form That is, the differential equation does not depend on the independent variable.   "
},
{
  "id": "ex-autonomous-logistic",
  "level": "2",
  "url": "fo5.html#ex-autonomous-logistic",
  "type": "Example",
  "number": "1.5.2",
  "title": "",
  "body": "  Autonomous equations have particularly nice slope fields.  Consider the differential equation This is of the form given by , so we should expect solutions to look like logistic functions. Indeed, solving results in for some constant . The resulting slope field takes the form below.      f(x,y) = 0.1*y*(5-y)        x    y(x)   gap = 1                 The slope field for the equation .   The blue solution curves correspond to initial values for which the solution is bounded below by 0 and grows to the carrying capacity of the system; the red solution curves show initial values below zero, and the green solution curves show initial values above .  Note the horizontal lines which create asymptotes for the solution curves. We call these output values equilibrium solutions    "
},
{
  "id": "def-equilibrium-solution",
  "level": "2",
  "url": "fo5.html#def-equilibrium-solution",
  "type": "Definition",
  "number": "1.5.4",
  "title": "Equilibrium Solution.",
  "body": " Equilibrium Solution  equilibrium solution (autonomous equation)   An equilibrium solution for an autonomous ODE occurs when    "
},
{
  "id": "sec-equilibrium-solutions-autonomous-3",
  "level": "2",
  "url": "fo5.html#sec-equilibrium-solutions-autonomous-3",
  "type": "Example",
  "number": "1.5.5",
  "title": "",
  "body": "  In , we see from that there are two equilibrium solutions: and .  If we assume that the example describes the growth of a population, then the equilibrium solutions are communicating the carrying capacity of the population ( ) and the zero-population point ( ).  For initial values within the interval , we see population growth to the equilibrium point; for initial values outside of the equilibrium solutions, we see either a tendency away from (initial conditions below 0) or toward (initial conditions above 5) the equilibrium solutions. Physically, the first set of initial conditions don't make sense in a population context, but the second set of initial conditions demonstrate that when population is above the carrying capacity, it will always tend back toward the carrying capacity of the system.   "
},
{
  "id": "sec-equilibrium-solutions-autonomous-4",
  "level": "2",
  "url": "fo5.html#sec-equilibrium-solutions-autonomous-4",
  "type": "Note",
  "number": "1.5.6",
  "title": "",
  "body": " When analyzing the qualitative behavior of autonomous differential equations, we can use a phase line or phase diagram to capture the entirety of the behavior without sketching the slope field.  "
},
{
  "id": "def-phase-line",
  "level": "2",
  "url": "fo5.html#def-phase-line",
  "type": "Definition",
  "number": "1.5.7",
  "title": "Phase Line\/Phase Diagram.",
  "body": " Phase Line\/Phase Diagram  phase line  phase diagram   For an autonomous differential equation, the phase line or phase diagram for the differential equation is a diagram which captures the long-term behavior, drawn in the form of a line.   "
},
{
  "id": "sec-equilibrium-solutions-autonomous-6",
  "level": "2",
  "url": "fo5.html#sec-equilibrium-solutions-autonomous-6",
  "type": "Example",
  "number": "1.5.8",
  "title": "",
  "body": "  Again drawing on , from the slope field in , we note that initial conditions above the carrying capacity result in solutions tending down toward the carrying capacity, while those below the zero-point tend toward .  To draw the phase line, draw a line (traditionally vertical, but horizontal communicates the same idea) with the equilibrium points marked.  Then, use the information given to draw arrows in the segments created to indicate the direction of flow of the solutions.  The phase line for is shown below.          y(x) = 5  y(x) = 0      The phase line for the solutions to the equation    "
},
{
  "id": "def-equilibrium-source-sink-node",
  "level": "2",
  "url": "fo5.html#def-equilibrium-source-sink-node",
  "type": "Definition",
  "number": "1.5.10",
  "title": "Source\/Sink\/Node.",
  "body": " Source\/Sink\/Node  source  sink  node   An equilibrium solution is said to be a source if solution curves nearby tend away from the equilibrium solution.  An equilibrium solution is said to be a sink if solution curves nearby tend toward the equilibrium solution.  An equilibrium solution is said to be a node if it exhibits both source and sink behavior.   "
},
{
  "id": "sec-equilibrium-solutions-autonomous-8",
  "level": "2",
  "url": "fo5.html#sec-equilibrium-solutions-autonomous-8",
  "type": "Example",
  "number": "1.5.11",
  "title": "",
  "body": "  For and , the equilibrium solution is a sink because the solutions on either side tend toward 5; on the other hand, is a source because the solutions on either side tend away from 0.   "
},
{
  "id": "sec-equilibrium-solutions-autonomous-9",
  "level": "2",
  "url": "fo5.html#sec-equilibrium-solutions-autonomous-9",
  "type": "Checkpoint",
  "number": "1.5.12",
  "title": "",
  "body": "  For each differential equation below, draw the phase line and classify each equilibrium solution as a sink, source, or node.                           "
},
{
  "id": "fo6",
  "level": "1",
  "url": "fo6.html",
  "type": "Section",
  "number": "1.6",
  "title": "FO6: Applications of First-Order Differential Equations",
  "body": " FO6: Applications of First-Order Differential Equations     I can solve applied problems resulting from first-order differential equations.      Mixing Problems   A 100-liter tank contains 10 kilograms of salt dissolved in 60 liters of water. A solution of water and salt (brine) with a concentration of 0.1 kilograms per liter is flowing in at the rate of 5 liters a minute. The solution in the tank is well stirred and flows out at a rate of 3 liters a minute. How much salt is in the tank when the tank is full?  We need to find the differential equation which results from this setup. Let be the number of kilograms of salt in the tank, and let denote the time in minutes. Let denote the inflow rate of brine, denote the outflow rate from the tank, denote the brine concentration for the inflow, and denote the brine outflow concentration.  For some small change in time, , the change in ( ) is approximately given by Dividing through by and taking the limit as , we get So for this example, we have                   , where , so that    This gives our differential equation   We can solve using the integrating factor or the Laplace transform; no matter the method of solution, we end with To find the amount of salt, note that the net inflow rate is 2 liters per minute; this means that the tank is full when , or . So,      Financial Applications   Suppose a sum of money is deposited in a savings account that pays interest compounded continuously at a constant rate of per unit of money per unit time. If is the size of the deposit at time , then the approximate increment in is given by which resolves to the equality This is a separable equation, so we get the solution     Suppose is the amount of an outstanding loan at time , and let be the constant rate at which the money has been borrowed. Let be the repayment per unit time. For a short period of time, we have which resolves to which is a linear equation. Solving gives for the initial loan amount of .     Physics\/Engineering Applications   We will derive the formula for free fall in gravity. Let be the constant mass of an object falling in a gravitational field and let be the position, velocity, and acceleration (respectively) for the object at time . Let be the acceleration due to gravity, and let be a coefficient which characterizes the resistance of the ambient medium to the motion of the object.  Newton's Second Law of motion indicates that . To build the model, we make the assumption that the resistance in the falling body is proportional to the object's velocity. This means that the force experienced by the body is given by Since , we can rewrite which is a linear equation. Rearranging, we have Whether by the techniques of or (and noting that ), we have Since , using the initial condition , we can solve for :     "
},
{
  "id": "fo6-2",
  "level": "2",
  "url": "fo6.html#fo6-2",
  "type": "Objectives",
  "number": "1.6",
  "title": "",
  "body": "   I can solve applied problems resulting from first-order differential equations.    "
},
{
  "id": "sec-first-order-applications-mixing-first-order-2",
  "level": "2",
  "url": "fo6.html#sec-first-order-applications-mixing-first-order-2",
  "type": "Example",
  "number": "1.6.1",
  "title": "",
  "body": " A 100-liter tank contains 10 kilograms of salt dissolved in 60 liters of water. A solution of water and salt (brine) with a concentration of 0.1 kilograms per liter is flowing in at the rate of 5 liters a minute. The solution in the tank is well stirred and flows out at a rate of 3 liters a minute. How much salt is in the tank when the tank is full?  We need to find the differential equation which results from this setup. Let be the number of kilograms of salt in the tank, and let denote the time in minutes. Let denote the inflow rate of brine, denote the outflow rate from the tank, denote the brine concentration for the inflow, and denote the brine outflow concentration.  For some small change in time, , the change in ( ) is approximately given by Dividing through by and taking the limit as , we get So for this example, we have                   , where , so that    This gives our differential equation   We can solve using the integrating factor or the Laplace transform; no matter the method of solution, we end with To find the amount of salt, note that the net inflow rate is 2 liters per minute; this means that the tank is full when , or . So,   "
},
{
  "id": "sec-first-order-applications-finance-2",
  "level": "2",
  "url": "fo6.html#sec-first-order-applications-finance-2",
  "type": "Example",
  "number": "1.6.2",
  "title": "",
  "body": " Suppose a sum of money is deposited in a savings account that pays interest compounded continuously at a constant rate of per unit of money per unit time. If is the size of the deposit at time , then the approximate increment in is given by which resolves to the equality This is a separable equation, so we get the solution   "
},
{
  "id": "sec-first-order-applications-finance-3",
  "level": "2",
  "url": "fo6.html#sec-first-order-applications-finance-3",
  "type": "Example",
  "number": "1.6.3",
  "title": "",
  "body": " Suppose is the amount of an outstanding loan at time , and let be the constant rate at which the money has been borrowed. Let be the repayment per unit time. For a short period of time, we have which resolves to which is a linear equation. Solving gives for the initial loan amount of .  "
},
{
  "id": "sec-first-order-applications-physics-engineering-2",
  "level": "2",
  "url": "fo6.html#sec-first-order-applications-physics-engineering-2",
  "type": "Example",
  "number": "1.6.4",
  "title": "",
  "body": " We will derive the formula for free fall in gravity. Let be the constant mass of an object falling in a gravitational field and let be the position, velocity, and acceleration (respectively) for the object at time . Let be the acceleration due to gravity, and let be a coefficient which characterizes the resistance of the ambient medium to the motion of the object.  Newton's Second Law of motion indicates that . To build the model, we make the assumption that the resistance in the falling body is proportional to the object's velocity. This means that the force experienced by the body is given by Since , we can rewrite which is a linear equation. Rearranging, we have Whether by the techniques of or (and noting that ), we have Since , using the initial condition , we can solve for :   "
},
{
  "id": "worksheet-FO1",
  "level": "1",
  "url": "worksheet-FO1.html",
  "type": "Worksheet",
  "number": "2.1",
  "title": "FO1: Solutions to Differential Equations",
  "body": " FO1: Solutions to Differential Equations      I can determine if a function or family of functions is a solution to a given differential equation, classify a differential equation as linear or nonlinear, and identify its order.     Throughout these investigations, you will work with your group to develop conjectures, examine mathematical evidence, and construct arguments about solutions to differential equations.  Although some computations may be distributed among group members, everyone should contribute to the discussion and be prepared to explain the reasoning behind the group's conclusions. You do not need to agree initially, but you should work toward a shared understanding.      What Makes a Function a Solution?   Consider the differential equation Your group will investigate the following six functions.     Function A     Function B     Function C       Function D     Function E     Function F        Predict   Before performing any computations, discuss which functions you suspect are solutions. What features of the functions inform your predictions? Record any disagreements within your group.     Investigate   Distribute the six functions among your group members. Determine whether each function satisfies the differential equation, and explain your reasoning to one another.  Organize your collective results below.    Function  Solution?  Mathematical evidence    A      B      C      D      E      F         Conjecture   What relationships do you observe among the functions that are solutions? Use your observations to propose a family of solutions.     Justify   Develop a mathematical argument demonstrating that every member of your proposed family satisfies the differential equation.     Evaluate   Another group claims that your family contains every possible solution to the differential equation.  Does the argument you developed establish this claim? What is the difference between showing that every member of a family is a solution and showing that every solution belongs to that family?         What Can We Know About an Unknown Solution?   Suppose that is a solution to the differential equation Four students make claims about the behavior of .     Student A  Every solution must be increasing because its derivative is always nonnegative.    Student B  A solution could be constant because its derivative can equal zero.      Student C  A solution could have a horizontal tangent line without having a local extremum.    Student D  We cannot determine whether a solution is increasing until we know its formula.       Discuss   Individually consider each student's claim before discussing it with your group.  Which claims generate agreement? Which generate disagreement? Identify the mathematical ideas underlying your disagreements.     Investigate   Use the differential equation to investigate the four claims. Without determining a formula for , consider the following questions.    What possible values can take?    Under what conditions can ?    Can those conditions hold throughout an open interval?    What does the sign of tell you about the behavior of ?       Reach a Consensus   Develop a collective mathematical response to each student's claim. If a claim is incorrect or imprecise, revise it to make it mathematically accurate.     Generalize   What information can a differential equation provide about a solution even when the formula for that solution is unknown?         When Does a Proposed Function Become a Solution?   Each of the following investigations consists of a differential equation and a proposed function involving a real parameter .  Determine all values of for which the proposed function is a solution on the indicated domain.     Investigation A     Domain:    Investigation B     Domain:      Investigation C     Domain:    Investigation D     Domain:       Investigate   Distribute the investigations among your group members. Each member should determine the permissible values of for their assigned investigation.  Be prepared to explain not only why your values work, but also why no other values work.     Compare   Share your results with one another. Identify similarities and differences in the mathematical reasoning used in the four investigations.  Why do some investigations produce one permissible value of , others several values, and others infinitely many values?     Construct   As a group, construct another investigation for which no real value of makes the proposed function a solution.  Justify your construction.     Generalize   Develop a general strategy for determining the values of a parameter for which a proposed function satisfies a differential equation.  How does your strategy ensure that you have found every permissible value of the parameter?         Are These the Same Family?   Three students propose families of solutions to the differential equation     Student A     Student B     Student C     In each proposed family, is an arbitrary real constant.    Predict   Discuss whether you believe the three students have proposed the same family of functions.  What would it mean for two differently written families to be the same?     Verify   Determine whether every member of each proposed family satisfies the differential equation.  Share and compare your mathematical arguments.     Represent   Sketch several members of each proposed family. Select values of that help illustrate both similarities and differences among the families.  Use your sketches to construct a diagram illustrating the relationships among the three collections of functions.     Defend   Another student argues that the three families must be equivalent because each contains an arbitrary constant.  Develop a mathematical response to this argument. Use specific functions as evidence.     Create   Construct a fourth family of solutions that describes a different collection of functions from each of the three proposed families.  Explain how your family differs from the other three.     Generalize   What is the difference between a family of solutions and the collection of all solutions to a differential equation?         Have We Changed the Solutions?   Consider the following three differential equations.    Equation A     Equation B     Equation C     Three students disagree about the relationships among the equations.   Student A: All three equations have exactly the same solutions because they are algebraically equivalent.   Student B: Dividing by the dependent variable may eliminate solutions.   Student C: Multiplying by the dependent variable must introduce additional solutions.    Discuss   Which arguments initially appear convincing? Identify any disagreements within your group and explain the reasoning behind them.     Test   Investigate whether each function below is a solution to each differential equation on .  Complete the table using your collective results.    Function  Equation A  Equation B  Equation C                               Resolve   Reconsider the three students' claims using the mathematical evidence you have collected.  Which claims have you established? Which claims have you disproved? Which claims remain unresolved?     Extend   Can you establish that every solution to Equation B is also a solution to Equation A without knowing a formula for the solution?  Can you make a similar argument relating Equations A and C?     Generalize   Develop a recommendation for manipulating differential equations without inadvertently eliminating or introducing solutions.  What role do restrictions on the dependent variable play in your recommendation?         Reverse-Engineering Differential Equations   In the preceding investigations, you were given differential equations and asked to reason about their solutions. We now reverse this process.  Your instructor will assign your group one of the following functions or families of functions.     Family A     Family B     Family C       Family D       Family E     Family F      All parameters are arbitrary real constants. Consider each function on intervals where it is defined.    Construct   Construct two distinct differential equations for which your assigned function, or every member of your assigned family, is a solution.  Your differential equations should not simply be algebraic rearrangements of one another. They should describe genuinely different conditions on their solutions.     Classify   Identify the order of each constructed differential equation and determine whether it is linear or nonlinear.  Develop a mathematical justification for each classification.     Exchange and Review   Exchange your constructions and assigned function or family with another group.  Review the other group's work by investigating the following.    Does the assigned function or every member of the assigned family satisfy both equations?    Are the equations genuinely different?    Are the classifications of order and linearity correct?    Provide mathematical feedback to the other group.     Revise   Consider the feedback provided by the reviewing group. Revise your constructions or justifications as necessary.     Reflect   What does the existence of distinct differential equations sharing a solution tell you about the relationship between a differential equation and its solutions?         Developing a Collective Understanding   Draw upon your group's work throughout the preceding investigations to develop responses to the following questions. Your responses should communicate mathematical ideas rather than simply describe computational procedures.     What does it mean for a function to be a solution to a differential equation on an interval?      What does it mean for a family of functions to be a family of solutions to a differential equation? How does this differ from describing every solution to the equation?      What information can a differential equation provide about its solutions without providing explicit formulas for those solutions?      What mathematical considerations beyond differentiation and substitution are involved in determining whether a function is a solution?      Suppose another student will begin studying differential equations tomorrow.  Develop a mathematical explanation of what it means to be a solution to a differential equation that you could share with that student. Include an example that illustrates an important distinction or subtlety uncovered during your investigations.      "
},
{
  "id": "worksheet-FO1-2-1",
  "level": "2",
  "url": "worksheet-FO1.html#worksheet-FO1-2-1",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   I can determine if a function or family of functions is a solution to a given differential equation, classify a differential equation as linear or nonlinear, and identify its order.    "
},
{
  "id": "FO1-investigation-1",
  "level": "2",
  "url": "worksheet-FO1.html#FO1-investigation-1",
  "type": "Worksheet Exercise",
  "number": "2.1.1",
  "title": "What Makes a Function a Solution?",
  "body": " What Makes a Function a Solution?   Consider the differential equation Your group will investigate the following six functions.     Function A     Function B     Function C       Function D     Function E     Function F        Predict   Before performing any computations, discuss which functions you suspect are solutions. What features of the functions inform your predictions? Record any disagreements within your group.     Investigate   Distribute the six functions among your group members. Determine whether each function satisfies the differential equation, and explain your reasoning to one another.  Organize your collective results below.    Function  Solution?  Mathematical evidence    A      B      C      D      E      F         Conjecture   What relationships do you observe among the functions that are solutions? Use your observations to propose a family of solutions.     Justify   Develop a mathematical argument demonstrating that every member of your proposed family satisfies the differential equation.     Evaluate   Another group claims that your family contains every possible solution to the differential equation.  Does the argument you developed establish this claim? What is the difference between showing that every member of a family is a solution and showing that every solution belongs to that family?    "
},
{
  "id": "FO1-investigation-2",
  "level": "2",
  "url": "worksheet-FO1.html#FO1-investigation-2",
  "type": "Worksheet Exercise",
  "number": "2.1.2",
  "title": "What Can We Know About an Unknown Solution?",
  "body": " What Can We Know About an Unknown Solution?   Suppose that is a solution to the differential equation Four students make claims about the behavior of .     Student A  Every solution must be increasing because its derivative is always nonnegative.    Student B  A solution could be constant because its derivative can equal zero.      Student C  A solution could have a horizontal tangent line without having a local extremum.    Student D  We cannot determine whether a solution is increasing until we know its formula.       Discuss   Individually consider each student's claim before discussing it with your group.  Which claims generate agreement? Which generate disagreement? Identify the mathematical ideas underlying your disagreements.     Investigate   Use the differential equation to investigate the four claims. Without determining a formula for , consider the following questions.    What possible values can take?    Under what conditions can ?    Can those conditions hold throughout an open interval?    What does the sign of tell you about the behavior of ?       Reach a Consensus   Develop a collective mathematical response to each student's claim. If a claim is incorrect or imprecise, revise it to make it mathematically accurate.     Generalize   What information can a differential equation provide about a solution even when the formula for that solution is unknown?    "
},
{
  "id": "FO1-investigation-3",
  "level": "2",
  "url": "worksheet-FO1.html#FO1-investigation-3",
  "type": "Worksheet Exercise",
  "number": "2.1.3",
  "title": "When Does a Proposed Function Become a Solution?",
  "body": " When Does a Proposed Function Become a Solution?   Each of the following investigations consists of a differential equation and a proposed function involving a real parameter .  Determine all values of for which the proposed function is a solution on the indicated domain.     Investigation A     Domain:    Investigation B     Domain:      Investigation C     Domain:    Investigation D     Domain:       Investigate   Distribute the investigations among your group members. Each member should determine the permissible values of for their assigned investigation.  Be prepared to explain not only why your values work, but also why no other values work.     Compare   Share your results with one another. Identify similarities and differences in the mathematical reasoning used in the four investigations.  Why do some investigations produce one permissible value of , others several values, and others infinitely many values?     Construct   As a group, construct another investigation for which no real value of makes the proposed function a solution.  Justify your construction.     Generalize   Develop a general strategy for determining the values of a parameter for which a proposed function satisfies a differential equation.  How does your strategy ensure that you have found every permissible value of the parameter?    "
},
{
  "id": "FO1-investigation-4",
  "level": "2",
  "url": "worksheet-FO1.html#FO1-investigation-4",
  "type": "Worksheet Exercise",
  "number": "2.1.4",
  "title": "Are These the Same Family?",
  "body": " Are These the Same Family?   Three students propose families of solutions to the differential equation     Student A     Student B     Student C     In each proposed family, is an arbitrary real constant.    Predict   Discuss whether you believe the three students have proposed the same family of functions.  What would it mean for two differently written families to be the same?     Verify   Determine whether every member of each proposed family satisfies the differential equation.  Share and compare your mathematical arguments.     Represent   Sketch several members of each proposed family. Select values of that help illustrate both similarities and differences among the families.  Use your sketches to construct a diagram illustrating the relationships among the three collections of functions.     Defend   Another student argues that the three families must be equivalent because each contains an arbitrary constant.  Develop a mathematical response to this argument. Use specific functions as evidence.     Create   Construct a fourth family of solutions that describes a different collection of functions from each of the three proposed families.  Explain how your family differs from the other three.     Generalize   What is the difference between a family of solutions and the collection of all solutions to a differential equation?    "
},
{
  "id": "FO1-investigation-5",
  "level": "2",
  "url": "worksheet-FO1.html#FO1-investigation-5",
  "type": "Worksheet Exercise",
  "number": "2.1.5",
  "title": "Have We Changed the Solutions?",
  "body": " Have We Changed the Solutions?   Consider the following three differential equations.    Equation A     Equation B     Equation C     Three students disagree about the relationships among the equations.   Student A: All three equations have exactly the same solutions because they are algebraically equivalent.   Student B: Dividing by the dependent variable may eliminate solutions.   Student C: Multiplying by the dependent variable must introduce additional solutions.    Discuss   Which arguments initially appear convincing? Identify any disagreements within your group and explain the reasoning behind them.     Test   Investigate whether each function below is a solution to each differential equation on .  Complete the table using your collective results.    Function  Equation A  Equation B  Equation C                               Resolve   Reconsider the three students' claims using the mathematical evidence you have collected.  Which claims have you established? Which claims have you disproved? Which claims remain unresolved?     Extend   Can you establish that every solution to Equation B is also a solution to Equation A without knowing a formula for the solution?  Can you make a similar argument relating Equations A and C?     Generalize   Develop a recommendation for manipulating differential equations without inadvertently eliminating or introducing solutions.  What role do restrictions on the dependent variable play in your recommendation?    "
},
{
  "id": "FO1-investigation-6",
  "level": "2",
  "url": "worksheet-FO1.html#FO1-investigation-6",
  "type": "Worksheet Exercise",
  "number": "2.1.6",
  "title": "Reverse-Engineering Differential Equations.",
  "body": " Reverse-Engineering Differential Equations   In the preceding investigations, you were given differential equations and asked to reason about their solutions. We now reverse this process.  Your instructor will assign your group one of the following functions or families of functions.     Family A     Family B     Family C       Family D       Family E     Family F      All parameters are arbitrary real constants. Consider each function on intervals where it is defined.    Construct   Construct two distinct differential equations for which your assigned function, or every member of your assigned family, is a solution.  Your differential equations should not simply be algebraic rearrangements of one another. They should describe genuinely different conditions on their solutions.     Classify   Identify the order of each constructed differential equation and determine whether it is linear or nonlinear.  Develop a mathematical justification for each classification.     Exchange and Review   Exchange your constructions and assigned function or family with another group.  Review the other group's work by investigating the following.    Does the assigned function or every member of the assigned family satisfy both equations?    Are the equations genuinely different?    Are the classifications of order and linearity correct?    Provide mathematical feedback to the other group.     Revise   Consider the feedback provided by the reviewing group. Revise your constructions or justifications as necessary.     Reflect   What does the existence of distinct differential equations sharing a solution tell you about the relationship between a differential equation and its solutions?    "
},
{
  "id": "FO1-synthesis",
  "level": "2",
  "url": "worksheet-FO1.html#FO1-synthesis",
  "type": "Worksheet Exercise",
  "number": "2.1.7",
  "title": "Developing a Collective Understanding.",
  "body": " Developing a Collective Understanding   Draw upon your group's work throughout the preceding investigations to develop responses to the following questions. Your responses should communicate mathematical ideas rather than simply describe computational procedures.     What does it mean for a function to be a solution to a differential equation on an interval?      What does it mean for a family of functions to be a family of solutions to a differential equation? How does this differ from describing every solution to the equation?      What information can a differential equation provide about its solutions without providing explicit formulas for those solutions?      What mathematical considerations beyond differentiation and substitution are involved in determining whether a function is a solution?      Suppose another student will begin studying differential equations tomorrow.  Develop a mathematical explanation of what it means to be a solution to a differential equation that you could share with that student. Include an example that illustrates an important distinction or subtlety uncovered during your investigations.    "
},
{
  "id": "worksheet-FO2",
  "level": "1",
  "url": "worksheet-FO2.html",
  "type": "Worksheet",
  "number": "2.2",
  "title": "FO2: Separation of Variables",
  "body": " FO2: Separation of Variables      I can determine when to use separation of variables to solve a first-order differential equation and appropriately apply the technique to find a solution.     Throughout these investigations, your group will examine the structure of differential equations, develop a technique for determining their solutions, and investigate the mathematical considerations involved in applying that technique.  Everyone should contribute to the mathematical discussions and be prepared to explain the reasoning behind the group's conclusions.      Recognizing Mathematical Structure   Consider the following differential equations. Although each equation is first-order, the relationships between the independent and dependent variables differ.     Equation A     Equation B     Equation C       Equation D     Equation E     Equation F       Equation G     Equation H     Equation I        Sort   Without attempting to solve the differential equations, organize them into collections based on similarities in their mathematical structure.  Discuss possible ways of organizing the equations and explain the criteria your group ultimately chooses.     Investigate   Determine which equations can be expressed in the form For each equation that can be expressed in this form, identify appropriate functions and .  Consider whether algebraic manipulation might reveal a structure that is not immediately apparent.     Evaluate   A student claims that a differential equation cannot have the desired structure if its right-hand side contains addition.  Develop a mathematical response to this claim using examples from the preceding investigation.     Generalize   A first-order differential equation that can be expressed in the form is called a separable differential equation .  Develop a strategy for recognizing whether a differential equation is separable. What features should you examine before making a decision?         Why Does Separation Work?   Suppose that is a differentiable function of satisfying For now, suppose that throughout the interval under consideration.  Two students propose different approaches to determining a solution.    Student A  Rearrange the differential equation to obtain Integrate both sides.    Student B  Divide both sides by to obtain Recognize the left-hand side as the derivative of a composition of functions.      Discuss   Compare the two approaches. What mathematical operations are the students performing? In what ways are their approaches similar or different?     Connect   Use the chain rule to compute How does your result relate to Student B's approach?     Investigate   Carry out both students' approaches and compare the resulting equations.  Do the approaches produce equivalent relationships between and ? Explain.     Generalize   Now suppose that satisfies the separable differential equation where throughout the interval under consideration.  Suppose that is an antiderivative of . Use the chain rule to explain why   What relationship between and follows from this equation?     Justify   Explain why the technique of separation of variables works. Your explanation should describe the mathematical ideas underlying the technique rather than simply list its computational steps.         Comparing Solution Processes   Each of the following differential equations is separable, but applying separation of variables leads to different mathematical considerations.     Investigation A     Investigation B       Investigation C     Investigation D        Investigate   Distribute the differential equations among your group members.  Apply separation of variables to determine a family of solutions to your assigned equation. Record any restrictions introduced during the solution process.  Verify your result by differentiating the relationship you obtained.     Compare   Share your solution processes with one another. Organize your collective results in the following table.    Equation  Integrated relationship  Explicit solution  Restrictions    A       B       C       D       What mathematical steps were common to all four investigations? What difficulties were specific to particular equations?     Discuss   In Investigation C, separation of variables produces a relationship involving .  Why might this relationship describe more than one explicit function? Can both branches represent solutions? What restrictions must be considered?     Evaluate   A student claims that separation of variables has not successfully solved a differential equation unless the resulting relationship can be expressed explicitly as .  Discuss the merits and limitations of this claim.         Have We Lost Any Solutions?   Recall from our investigation of solutions to differential equations that algebraic manipulation can change the collection of solutions to an equation.  Consider the differential equation Three students begin investigating the equation in different ways.    Student A     Separate the variables and integrate.    Student B     Investigate whether any constant functions satisfy the equation.    Student C  Separation of variables should automatically produce every solution, so investigating constant functions is unnecessary.      Discuss   What assumptions are implicit in Student A's approach? What mathematical purpose might Student B's approach serve?     Investigate   Determine all constant functions satisfying the original differential equation.  Determine whether those functions satisfy the separated equation proposed by Student A.     Solve   Carry out Student A's approach using the partial fraction decomposition   Determine a family of nonconstant solutions and identify the restrictions on any arbitrary constants introduced during the solution process.     Resolve   Reconsider Student C's claim. Does the family obtained through separation automatically include the constant solutions?  Distinguish between solutions obtained through the integration process and solutions recovered by examining the resulting formula.     Generalize   Suppose that a differential equation can be expressed as Develop a recommendation for investigating solutions before dividing by .  Explain why this recommendation is mathematically necessary.         What Does an Initial Condition Determine?   Consider the differential equation Applying separation of variables to nonzero solutions produces the family where is a real constant.  Your group will investigate the following four initial conditions.     Condition A     Condition B       Condition C     Condition D        Predict   Before determining explicit solutions, use the differential equation to predict the behavior of solutions satisfying each initial condition.  What can you conclude about their slopes, monotonicity, and possible constant behavior?     Investigate   Distribute the initial conditions among your group members. Determine a solution satisfying each condition.  Identify the maximal interval containing on which each solution is defined.  If a solution cannot be obtained from the displayed family, explain why and investigate whether another solution exists.     Represent   Share your solutions and sketch all four on a common set of axes.  Use your collective representation to compare the behavior and domains of the four solutions.     Evaluate   A student claims that the domain of the solution to Condition A is   Explain the distinction between the domain of the displayed formula and the interval of solution to the initial value problem.     Generalize   What additional information does an initial condition provide when solving a differential equation?  Explain why determining the value of an arbitrary constant may not be sufficient to completely describe the solution to an initial value problem.         Reverse-Engineering Separable Equations   In the preceding investigations, you were given differential equations and asked to determine their solutions. We now reverse this process.  Your instructor will assign your group one of the following mathematical challenges.     Challenge A  Construct a separable differential equation that is nonlinear and has exactly two constant solutions.    Challenge B  Construct a separable differential equation whose separable structure is not immediately apparent.      Challenge C  Construct a separable differential equation for which integration produces a logarithmic relationship involving the dependent variable.    Challenge D  Construct a separable differential equation for which different initial conditions produce solutions with different maximal intervals.      Challenge E  Construct a separable differential equation for which integration produces an implicit relationship with multiple possible branches.    Challenge F  Construct a separable differential equation having no constant solutions and involving both the independent and dependent variables.       Construct   Develop a differential equation satisfying your assigned challenge. Justify why it satisfies each specified condition.     Solve   Apply separation of variables to determine a family of solutions to your constructed equation.  Investigate any constant solutions and identify restrictions introduced during the solution process.     Exchange and Review   Exchange your differential equation and assigned challenge with another group, but do not provide your solution process.  Investigate whether the other group's equation satisfies its assigned challenge. Apply separation of variables and compare your results with those obtained by the constructing group.     Revise   Discuss any differences between the two solution processes. Revise your construction or mathematical arguments as necessary.     Reflect   How does constructing a separable differential equation require different mathematical reasoning from solving one?         Developing a Collective Understanding   Draw upon your group's work throughout the preceding investigations to develop responses to the following questions. Your responses should communicate mathematical ideas rather than simply describe computational procedures.     What mathematical structure makes a differential equation separable? How can that structure be recognized?      Why does separation of variables provide a technique for determining solutions to differential equations? Explain the role of the chain rule and integration.      Why might applying separation of variables fail to produce every solution to a differential equation? How can this difficulty be addressed?      What mathematical considerations are involved in determining whether a relationship obtained through integration actually describes a solution to a differential equation?      Develop a strategy that another student could use when encountering an unfamiliar first-order differential equation.  Your strategy should explain how to determine whether separation of variables is appropriate, how to apply the technique, and how to evaluate the resulting solutions.  Organize your strategy as a flowchart, diagram, or mathematical explanation.      "
},
{
  "id": "worksheet-FO2-2-1",
  "level": "2",
  "url": "worksheet-FO2.html#worksheet-FO2-2-1",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   I can determine when to use separation of variables to solve a first-order differential equation and appropriately apply the technique to find a solution.    "
},
{
  "id": "FO2-investigation-1",
  "level": "2",
  "url": "worksheet-FO2.html#FO2-investigation-1",
  "type": "Worksheet Exercise",
  "number": "2.2.1",
  "title": "Recognizing Mathematical Structure.",
  "body": " Recognizing Mathematical Structure   Consider the following differential equations. Although each equation is first-order, the relationships between the independent and dependent variables differ.     Equation A     Equation B     Equation C       Equation D     Equation E     Equation F       Equation G     Equation H     Equation I        Sort   Without attempting to solve the differential equations, organize them into collections based on similarities in their mathematical structure.  Discuss possible ways of organizing the equations and explain the criteria your group ultimately chooses.     Investigate   Determine which equations can be expressed in the form For each equation that can be expressed in this form, identify appropriate functions and .  Consider whether algebraic manipulation might reveal a structure that is not immediately apparent.     Evaluate   A student claims that a differential equation cannot have the desired structure if its right-hand side contains addition.  Develop a mathematical response to this claim using examples from the preceding investigation.     Generalize   A first-order differential equation that can be expressed in the form is called a separable differential equation .  Develop a strategy for recognizing whether a differential equation is separable. What features should you examine before making a decision?    "
},
{
  "id": "FO2-investigation-2",
  "level": "2",
  "url": "worksheet-FO2.html#FO2-investigation-2",
  "type": "Worksheet Exercise",
  "number": "2.2.2",
  "title": "Why Does Separation Work?",
  "body": " Why Does Separation Work?   Suppose that is a differentiable function of satisfying For now, suppose that throughout the interval under consideration.  Two students propose different approaches to determining a solution.    Student A  Rearrange the differential equation to obtain Integrate both sides.    Student B  Divide both sides by to obtain Recognize the left-hand side as the derivative of a composition of functions.      Discuss   Compare the two approaches. What mathematical operations are the students performing? In what ways are their approaches similar or different?     Connect   Use the chain rule to compute How does your result relate to Student B's approach?     Investigate   Carry out both students' approaches and compare the resulting equations.  Do the approaches produce equivalent relationships between and ? Explain.     Generalize   Now suppose that satisfies the separable differential equation where throughout the interval under consideration.  Suppose that is an antiderivative of . Use the chain rule to explain why   What relationship between and follows from this equation?     Justify   Explain why the technique of separation of variables works. Your explanation should describe the mathematical ideas underlying the technique rather than simply list its computational steps.    "
},
{
  "id": "FO2-investigation-3",
  "level": "2",
  "url": "worksheet-FO2.html#FO2-investigation-3",
  "type": "Worksheet Exercise",
  "number": "2.2.3",
  "title": "Comparing Solution Processes.",
  "body": " Comparing Solution Processes   Each of the following differential equations is separable, but applying separation of variables leads to different mathematical considerations.     Investigation A     Investigation B       Investigation C     Investigation D        Investigate   Distribute the differential equations among your group members.  Apply separation of variables to determine a family of solutions to your assigned equation. Record any restrictions introduced during the solution process.  Verify your result by differentiating the relationship you obtained.     Compare   Share your solution processes with one another. Organize your collective results in the following table.    Equation  Integrated relationship  Explicit solution  Restrictions    A       B       C       D       What mathematical steps were common to all four investigations? What difficulties were specific to particular equations?     Discuss   In Investigation C, separation of variables produces a relationship involving .  Why might this relationship describe more than one explicit function? Can both branches represent solutions? What restrictions must be considered?     Evaluate   A student claims that separation of variables has not successfully solved a differential equation unless the resulting relationship can be expressed explicitly as .  Discuss the merits and limitations of this claim.    "
},
{
  "id": "FO2-investigation-4",
  "level": "2",
  "url": "worksheet-FO2.html#FO2-investigation-4",
  "type": "Worksheet Exercise",
  "number": "2.2.4",
  "title": "Have We Lost Any Solutions?",
  "body": " Have We Lost Any Solutions?   Recall from our investigation of solutions to differential equations that algebraic manipulation can change the collection of solutions to an equation.  Consider the differential equation Three students begin investigating the equation in different ways.    Student A     Separate the variables and integrate.    Student B     Investigate whether any constant functions satisfy the equation.    Student C  Separation of variables should automatically produce every solution, so investigating constant functions is unnecessary.      Discuss   What assumptions are implicit in Student A's approach? What mathematical purpose might Student B's approach serve?     Investigate   Determine all constant functions satisfying the original differential equation.  Determine whether those functions satisfy the separated equation proposed by Student A.     Solve   Carry out Student A's approach using the partial fraction decomposition   Determine a family of nonconstant solutions and identify the restrictions on any arbitrary constants introduced during the solution process.     Resolve   Reconsider Student C's claim. Does the family obtained through separation automatically include the constant solutions?  Distinguish between solutions obtained through the integration process and solutions recovered by examining the resulting formula.     Generalize   Suppose that a differential equation can be expressed as Develop a recommendation for investigating solutions before dividing by .  Explain why this recommendation is mathematically necessary.    "
},
{
  "id": "FO2-investigation-5",
  "level": "2",
  "url": "worksheet-FO2.html#FO2-investigation-5",
  "type": "Worksheet Exercise",
  "number": "2.2.5",
  "title": "What Does an Initial Condition Determine?",
  "body": " What Does an Initial Condition Determine?   Consider the differential equation Applying separation of variables to nonzero solutions produces the family where is a real constant.  Your group will investigate the following four initial conditions.     Condition A     Condition B       Condition C     Condition D        Predict   Before determining explicit solutions, use the differential equation to predict the behavior of solutions satisfying each initial condition.  What can you conclude about their slopes, monotonicity, and possible constant behavior?     Investigate   Distribute the initial conditions among your group members. Determine a solution satisfying each condition.  Identify the maximal interval containing on which each solution is defined.  If a solution cannot be obtained from the displayed family, explain why and investigate whether another solution exists.     Represent   Share your solutions and sketch all four on a common set of axes.  Use your collective representation to compare the behavior and domains of the four solutions.     Evaluate   A student claims that the domain of the solution to Condition A is   Explain the distinction between the domain of the displayed formula and the interval of solution to the initial value problem.     Generalize   What additional information does an initial condition provide when solving a differential equation?  Explain why determining the value of an arbitrary constant may not be sufficient to completely describe the solution to an initial value problem.    "
},
{
  "id": "FO2-investigation-6",
  "level": "2",
  "url": "worksheet-FO2.html#FO2-investigation-6",
  "type": "Worksheet Exercise",
  "number": "2.2.6",
  "title": "Reverse-Engineering Separable Equations.",
  "body": " Reverse-Engineering Separable Equations   In the preceding investigations, you were given differential equations and asked to determine their solutions. We now reverse this process.  Your instructor will assign your group one of the following mathematical challenges.     Challenge A  Construct a separable differential equation that is nonlinear and has exactly two constant solutions.    Challenge B  Construct a separable differential equation whose separable structure is not immediately apparent.      Challenge C  Construct a separable differential equation for which integration produces a logarithmic relationship involving the dependent variable.    Challenge D  Construct a separable differential equation for which different initial conditions produce solutions with different maximal intervals.      Challenge E  Construct a separable differential equation for which integration produces an implicit relationship with multiple possible branches.    Challenge F  Construct a separable differential equation having no constant solutions and involving both the independent and dependent variables.       Construct   Develop a differential equation satisfying your assigned challenge. Justify why it satisfies each specified condition.     Solve   Apply separation of variables to determine a family of solutions to your constructed equation.  Investigate any constant solutions and identify restrictions introduced during the solution process.     Exchange and Review   Exchange your differential equation and assigned challenge with another group, but do not provide your solution process.  Investigate whether the other group's equation satisfies its assigned challenge. Apply separation of variables and compare your results with those obtained by the constructing group.     Revise   Discuss any differences between the two solution processes. Revise your construction or mathematical arguments as necessary.     Reflect   How does constructing a separable differential equation require different mathematical reasoning from solving one?    "
},
{
  "id": "FO2-synthesis",
  "level": "2",
  "url": "worksheet-FO2.html#FO2-synthesis",
  "type": "Worksheet Exercise",
  "number": "2.2.7",
  "title": "Developing a Collective Understanding.",
  "body": " Developing a Collective Understanding   Draw upon your group's work throughout the preceding investigations to develop responses to the following questions. Your responses should communicate mathematical ideas rather than simply describe computational procedures.     What mathematical structure makes a differential equation separable? How can that structure be recognized?      Why does separation of variables provide a technique for determining solutions to differential equations? Explain the role of the chain rule and integration.      Why might applying separation of variables fail to produce every solution to a differential equation? How can this difficulty be addressed?      What mathematical considerations are involved in determining whether a relationship obtained through integration actually describes a solution to a differential equation?      Develop a strategy that another student could use when encountering an unfamiliar first-order differential equation.  Your strategy should explain how to determine whether separation of variables is appropriate, how to apply the technique, and how to evaluate the resulting solutions.  Organize your strategy as a flowchart, diagram, or mathematical explanation.    "
},
{
  "id": "worksheet-FO3",
  "level": "1",
  "url": "worksheet-FO3.html",
  "type": "Worksheet",
  "number": "2.3",
  "title": "FO3: The Laplace Transform (First-Order Equations)",
  "body": " FO3: The Laplace Transform (First-Order Equations)      I can use the Laplace transform to solve first-order, linear differential equations with or without forcing terms.     In our previous investigations, we developed a technique for solving differential equations by exploiting relationships between the independent and dependent variables. We now investigate a technique that changes the representation of the problem itself.  Throughout these investigations, your group will examine relationships between functions and their Laplace transforms, compare mathematical arguments, and develop a strategy for solving differential equations using the Laplace transform.      Changing Mathematical Representations   Recall that the Laplace transform of a function is defined by whenever the integral converges.  Consider the following functions.     Function A     Function B     Function C       Function D     Function E     Function F        Predict   Examine the functions before computing their Laplace transforms. What similarities or differences do you expect to observe among their transforms?     Investigate   Distribute the functions among your group members. Using the definition, known transform pairs, or properties of the Laplace transform, determine the transform of each function.  Share your results and explain the mathematical reasoning used to obtain them.    Function  Laplace transform  Method used    A      B      C      D      E      F         Compare   Examine the relationships between Functions A, C, and F and their corresponding Laplace transforms.  How does the linearity of the Laplace transform allow us to determine the transform of Function F without evaluating an additional improper integral?     Evaluate   A student observes that all six Laplace transforms are rational functions of and concludes that the Laplace transform of every function must be a rational function.  Does the evidence collected by your group justify this conclusion? Explain.     Generalize   Several of the original functions involve exponential or trigonometric expressions, whereas their transforms involve algebraic expressions.  Discuss why changing the representation of a function in this way might be useful when solving differential equations.         Where Does the Initial Condition Go?   Suppose that is a sufficiently well-behaved differentiable function and that Three students propose expressions for the Laplace transform of .    Student A       Student B       Student C         Discuss   Which expressions initially appear mathematically reasonable? Discuss the reasoning that might lead someone to propose each expression.     Test   Use the following functions to investigate the three proposed expressions.      For each function, compute directly and compare the result with the three proposed expressions.  Why is it useful to investigate both functions rather than only the first?     Justify   Begin with the definition Apply integration by parts using   Assume that Develop a mathematical argument establishing which student's expression is correct.     Interpret   Identify precisely where the expression enters your mathematical argument.  Why does transforming a derivative require information about the original function at ?     Generalize   Explain why the relationship might be particularly useful when solving initial value problems.  What has happened to the derivative appearing in the original problem?         Two Approaches, One Solution   Consider the initial value problem Your group will investigate two approaches to determining its solution.    Approach A  Separation of variables    Approach B  The Laplace transform      Investigate   Divide your group into two smaller groups, with each investigating one of the proposed approaches.  For Approach A, apply separation of variables and use the initial condition to determine a particular solution.  For Approach B, let and apply the Laplace transform to both sides of the differential equation.  Solve the resulting equation for and determine the corresponding function .     Compare   Explain your solution processes to one another. Compare the mathematical operations performed in the two approaches.    Consideration  Approach A  Approach B    Initial operation      Role of integration      Use of initial condition      Intermediate equation      Resulting solution         Interpret   In Approach A, the initial condition is used after determining a family of solutions.  At what point is the initial condition incorporated into Approach B? How does this affect the nature of the solution process?     Extend   Now consider the more general initial value problem where and are real constants.  Use the Laplace transform to determine its solution. Explain the roles of and in the transformed equation and in the resulting solution.     Evaluate   Which approach would your group choose for this particular initial value problem? Explain.  Does the existence of a shorter solution technique make the other technique mathematically less valuable?         What Does the Forcing Term Change?   Consider the following four initial value problems. Each has the same initial condition and the same expression on the left-hand side of the differential equation.     Investigation A       Investigation B         Investigation C       Investigation D          Predict   Without solving the initial value problems, discuss which portions of their transformed equations you expect to be identical and which portions you expect to differ.     Investigate   Distribute the initial value problems among your group members.  Apply the Laplace transform to determine the solution to your assigned initial value problem. Record the transformed equation, the expression for , any necessary partial fraction decomposition, and the resulting function .     Compare   Share your solution processes and organize your collective results in the following table.    IVP  Transformed forcing      A       B       C       D       Which mathematical operations were common to all four solution processes? Which depended on the forcing term?     Generalize   Suppose that where and are real constants and .  Determine an expression for in terms of , , and .  Explain how this expression accounts for the similarities and differences observed in the preceding investigations.     Interpret   Rewrite your general expression for as the sum of two terms: one involving the initial condition and one involving the forcing term.  What does this representation suggest about the respective contributions of the initial condition and the forcing term to the solution?         From Algebra Back to Functions   Consider the initial value problem After applying the Laplace transform and solving for , a group obtains Three students propose different ways to recover the solution .    Student A  Rewrite the expression as     Student B  Rewrite the expression as     Student C  Rewrite the expression as       Discuss   Which proposed approaches appear mathematically reasonable? Identify similarities and differences among the three representations.     Investigate   Determine whether real values of and exist that make each of the first two representations equivalent to the original expression.  Determine whether Student C's proposed representation is correct. Justify your conclusions algebraically.     Recover   Use a correct representation of to determine .  Verify that your result satisfies both the original differential equation and its initial condition.     Compare   Reconsider Investigation B from the preceding exercise, in which the forcing term was .  Compare the denominators appearing in the two expressions for . Why does one involve distinct linear factors while the other involves a repeated linear factor?  How does this difference affect the resulting partial fraction decompositions and solutions?     Evaluate   A student proposes the general rule   Use the transform pair involving and the transform pair involving to investigate this claim.     Generalize   Explain the mathematical purpose of partial fraction decomposition when solving differential equations using the Laplace transform.  Why is it not sufficient simply to determine an algebraically correct expression for ?         Reverse-Engineering an Initial Value Problem   In the preceding investigations, you were given initial value problems and asked to determine their solutions. We now reverse this process.  Your instructor will assign your group one of the following functions.     Function A     Function B       Function C     Function D       Function E       Function F        Construct   Construct an initial value problem of the form for which your assigned function is a solution.  Determine appropriate expressions for and . Justify your construction.     Transform   Determine the Laplace transform of your assigned function directly.  Independently, apply the Laplace transform to your constructed initial value problem and solve for .  Explain why these two approaches must produce equivalent expressions.     Exchange and Review   Exchange your constructed initial value problem with another group. Do not provide the function from which your problem was constructed.  Apply the Laplace transform to solve the other group's initial value problem.  Compare your solution with the function originally assigned to that group. Investigate and resolve any discrepancies.     Extend   Suppose that your constructed differential equation remains unchanged, but its initial condition is replaced by   Without repeating the entire solution process, determine how this change affects and .     Reflect   What relationships did your group uncover among the forcing term, the initial condition, the transformed equation, and the resulting solution?  How did constructing an initial value problem require different mathematical reasoning from solving one?         Developing a Collective Understanding   Draw upon your group's work throughout the preceding investigations to develop responses to the following questions.  Your responses should communicate mathematical ideas rather than simply describe computational procedures.     What happens to a differential equation when the Laplace transform is applied to it?  Explain why the resulting equation may be easier to solve than the original differential equation.      What role does the initial condition play when solving a differential equation using the Laplace transform?  How does this differ from its role when using separation of variables?      Consider a first-order, linear differential equation with constant coefficients.  Which portions of the Laplace transform solution process depend on the forcing term, and which portions remain unchanged when the forcing term changes?      Why does solving for not complete the solution of the original initial value problem?  What mathematical considerations are involved in recovering from ?      Develop a mathematical representation of the entire process of solving an initial value problem using the Laplace transform.  Your representation should identify the different mathematical objects encountered during the process, the operations connecting them, and the roles of the initial condition and forcing term.  Organize your representation as a flowchart, diagram, or mathematical explanation that could help another student understand why the technique works.      "
},
{
  "id": "worksheet-FO3-2-1",
  "level": "2",
  "url": "worksheet-FO3.html#worksheet-FO3-2-1",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   I can use the Laplace transform to solve first-order, linear differential equations with or without forcing terms.    "
},
{
  "id": "FO3-investigation-1",
  "level": "2",
  "url": "worksheet-FO3.html#FO3-investigation-1",
  "type": "Worksheet Exercise",
  "number": "2.3.1",
  "title": "Changing Mathematical Representations.",
  "body": " Changing Mathematical Representations   Recall that the Laplace transform of a function is defined by whenever the integral converges.  Consider the following functions.     Function A     Function B     Function C       Function D     Function E     Function F        Predict   Examine the functions before computing their Laplace transforms. What similarities or differences do you expect to observe among their transforms?     Investigate   Distribute the functions among your group members. Using the definition, known transform pairs, or properties of the Laplace transform, determine the transform of each function.  Share your results and explain the mathematical reasoning used to obtain them.    Function  Laplace transform  Method used    A      B      C      D      E      F         Compare   Examine the relationships between Functions A, C, and F and their corresponding Laplace transforms.  How does the linearity of the Laplace transform allow us to determine the transform of Function F without evaluating an additional improper integral?     Evaluate   A student observes that all six Laplace transforms are rational functions of and concludes that the Laplace transform of every function must be a rational function.  Does the evidence collected by your group justify this conclusion? Explain.     Generalize   Several of the original functions involve exponential or trigonometric expressions, whereas their transforms involve algebraic expressions.  Discuss why changing the representation of a function in this way might be useful when solving differential equations.    "
},
{
  "id": "FO3-investigation-2",
  "level": "2",
  "url": "worksheet-FO3.html#FO3-investigation-2",
  "type": "Worksheet Exercise",
  "number": "2.3.2",
  "title": "Where Does the Initial Condition Go?",
  "body": " Where Does the Initial Condition Go?   Suppose that is a sufficiently well-behaved differentiable function and that Three students propose expressions for the Laplace transform of .    Student A       Student B       Student C         Discuss   Which expressions initially appear mathematically reasonable? Discuss the reasoning that might lead someone to propose each expression.     Test   Use the following functions to investigate the three proposed expressions.      For each function, compute directly and compare the result with the three proposed expressions.  Why is it useful to investigate both functions rather than only the first?     Justify   Begin with the definition Apply integration by parts using   Assume that Develop a mathematical argument establishing which student's expression is correct.     Interpret   Identify precisely where the expression enters your mathematical argument.  Why does transforming a derivative require information about the original function at ?     Generalize   Explain why the relationship might be particularly useful when solving initial value problems.  What has happened to the derivative appearing in the original problem?    "
},
{
  "id": "FO3-investigation-3",
  "level": "2",
  "url": "worksheet-FO3.html#FO3-investigation-3",
  "type": "Worksheet Exercise",
  "number": "2.3.3",
  "title": "Two Approaches, One Solution.",
  "body": " Two Approaches, One Solution   Consider the initial value problem Your group will investigate two approaches to determining its solution.    Approach A  Separation of variables    Approach B  The Laplace transform      Investigate   Divide your group into two smaller groups, with each investigating one of the proposed approaches.  For Approach A, apply separation of variables and use the initial condition to determine a particular solution.  For Approach B, let and apply the Laplace transform to both sides of the differential equation.  Solve the resulting equation for and determine the corresponding function .     Compare   Explain your solution processes to one another. Compare the mathematical operations performed in the two approaches.    Consideration  Approach A  Approach B    Initial operation      Role of integration      Use of initial condition      Intermediate equation      Resulting solution         Interpret   In Approach A, the initial condition is used after determining a family of solutions.  At what point is the initial condition incorporated into Approach B? How does this affect the nature of the solution process?     Extend   Now consider the more general initial value problem where and are real constants.  Use the Laplace transform to determine its solution. Explain the roles of and in the transformed equation and in the resulting solution.     Evaluate   Which approach would your group choose for this particular initial value problem? Explain.  Does the existence of a shorter solution technique make the other technique mathematically less valuable?    "
},
{
  "id": "FO3-investigation-4",
  "level": "2",
  "url": "worksheet-FO3.html#FO3-investigation-4",
  "type": "Worksheet Exercise",
  "number": "2.3.4",
  "title": "What Does the Forcing Term Change?",
  "body": " What Does the Forcing Term Change?   Consider the following four initial value problems. Each has the same initial condition and the same expression on the left-hand side of the differential equation.     Investigation A       Investigation B         Investigation C       Investigation D          Predict   Without solving the initial value problems, discuss which portions of their transformed equations you expect to be identical and which portions you expect to differ.     Investigate   Distribute the initial value problems among your group members.  Apply the Laplace transform to determine the solution to your assigned initial value problem. Record the transformed equation, the expression for , any necessary partial fraction decomposition, and the resulting function .     Compare   Share your solution processes and organize your collective results in the following table.    IVP  Transformed forcing      A       B       C       D       Which mathematical operations were common to all four solution processes? Which depended on the forcing term?     Generalize   Suppose that where and are real constants and .  Determine an expression for in terms of , , and .  Explain how this expression accounts for the similarities and differences observed in the preceding investigations.     Interpret   Rewrite your general expression for as the sum of two terms: one involving the initial condition and one involving the forcing term.  What does this representation suggest about the respective contributions of the initial condition and the forcing term to the solution?    "
},
{
  "id": "FO3-investigation-5",
  "level": "2",
  "url": "worksheet-FO3.html#FO3-investigation-5",
  "type": "Worksheet Exercise",
  "number": "2.3.5",
  "title": "From Algebra Back to Functions.",
  "body": " From Algebra Back to Functions   Consider the initial value problem After applying the Laplace transform and solving for , a group obtains Three students propose different ways to recover the solution .    Student A  Rewrite the expression as     Student B  Rewrite the expression as     Student C  Rewrite the expression as       Discuss   Which proposed approaches appear mathematically reasonable? Identify similarities and differences among the three representations.     Investigate   Determine whether real values of and exist that make each of the first two representations equivalent to the original expression.  Determine whether Student C's proposed representation is correct. Justify your conclusions algebraically.     Recover   Use a correct representation of to determine .  Verify that your result satisfies both the original differential equation and its initial condition.     Compare   Reconsider Investigation B from the preceding exercise, in which the forcing term was .  Compare the denominators appearing in the two expressions for . Why does one involve distinct linear factors while the other involves a repeated linear factor?  How does this difference affect the resulting partial fraction decompositions and solutions?     Evaluate   A student proposes the general rule   Use the transform pair involving and the transform pair involving to investigate this claim.     Generalize   Explain the mathematical purpose of partial fraction decomposition when solving differential equations using the Laplace transform.  Why is it not sufficient simply to determine an algebraically correct expression for ?    "
},
{
  "id": "FO3-investigation-6",
  "level": "2",
  "url": "worksheet-FO3.html#FO3-investigation-6",
  "type": "Worksheet Exercise",
  "number": "2.3.6",
  "title": "Reverse-Engineering an Initial Value Problem.",
  "body": " Reverse-Engineering an Initial Value Problem   In the preceding investigations, you were given initial value problems and asked to determine their solutions. We now reverse this process.  Your instructor will assign your group one of the following functions.     Function A     Function B       Function C     Function D       Function E       Function F        Construct   Construct an initial value problem of the form for which your assigned function is a solution.  Determine appropriate expressions for and . Justify your construction.     Transform   Determine the Laplace transform of your assigned function directly.  Independently, apply the Laplace transform to your constructed initial value problem and solve for .  Explain why these two approaches must produce equivalent expressions.     Exchange and Review   Exchange your constructed initial value problem with another group. Do not provide the function from which your problem was constructed.  Apply the Laplace transform to solve the other group's initial value problem.  Compare your solution with the function originally assigned to that group. Investigate and resolve any discrepancies.     Extend   Suppose that your constructed differential equation remains unchanged, but its initial condition is replaced by   Without repeating the entire solution process, determine how this change affects and .     Reflect   What relationships did your group uncover among the forcing term, the initial condition, the transformed equation, and the resulting solution?  How did constructing an initial value problem require different mathematical reasoning from solving one?    "
},
{
  "id": "FO3-synthesis",
  "level": "2",
  "url": "worksheet-FO3.html#FO3-synthesis",
  "type": "Worksheet Exercise",
  "number": "2.3.7",
  "title": "Developing a Collective Understanding.",
  "body": " Developing a Collective Understanding   Draw upon your group's work throughout the preceding investigations to develop responses to the following questions.  Your responses should communicate mathematical ideas rather than simply describe computational procedures.     What happens to a differential equation when the Laplace transform is applied to it?  Explain why the resulting equation may be easier to solve than the original differential equation.      What role does the initial condition play when solving a differential equation using the Laplace transform?  How does this differ from its role when using separation of variables?      Consider a first-order, linear differential equation with constant coefficients.  Which portions of the Laplace transform solution process depend on the forcing term, and which portions remain unchanged when the forcing term changes?      Why does solving for not complete the solution of the original initial value problem?  What mathematical considerations are involved in recovering from ?      Develop a mathematical representation of the entire process of solving an initial value problem using the Laplace transform.  Your representation should identify the different mathematical objects encountered during the process, the operations connecting them, and the roles of the initial condition and forcing term.  Organize your representation as a flowchart, diagram, or mathematical explanation that could help another student understand why the technique works.    "
},
{
  "id": "worksheet-FO4",
  "level": "1",
  "url": "worksheet-FO4.html",
  "type": "Worksheet",
  "number": "2.4",
  "title": "FO4: Slope Fields",
  "body": " FO4: Slope Fields      I can use a slope field to analyze the behaviors of solutions to a first-order differential equation.     In our previous investigations, we developed techniques for determining explicit formulas for solutions to differential equations. However, determining an explicit formula is not always possible or necessary.  Throughout these investigations, your group will examine how information about the derivative of an unknown function can be used to reason about the behavior of that function.  Your group should develop shared graphical representations, mathematical conjectures, and arguments supporting those conjectures. Everyone should be prepared to explain the reasoning behind the group's conclusions.      From Differential Equations to Slope Fields   Consider the differential equation Although we do not know an explicit formula for a solution, the differential equation provides information about the derivative of any solution passing through a particular point.    Interpret   Suppose that is a solution satisfying .  What must be true about ? What does this tell you about the graph of near the point ? What information remains unknown?     Predict   Without computing slopes at individual points, identify regions of the coordinate plane in which solutions must have positive, negative, or zero derivatives.  Justify your predictions using the differential equation.     Construct   Distribute the integer-coordinate points on the following grid among your group members.  At each assigned point, determine the slope of a solution passing through that point. Represent the slope using a short line segment centered at the point.                A blank Cartesian coordinate grid extending from negative two to positive two along both axes, with gridlines at integer values.    Combine your results to produce a shared graphical representation of the differential equation.     Generalize   A graphical representation of a first-order differential equation consisting of short line segments indicating the slopes of possible solutions is called a slope field .  Explain what an individual line segment represents and what the collection of line segments represents. Does the slope field itself represent a solution to the differential equation?         Reading a Slope Field   The following slope field represents a first-order differential equation. For now, investigate the slope field without using an algebraic representation of the differential equation.     f(x,y)=x-y               A Cartesian coordinate plane extending from negative three to positive three along both axes. Short line segments are centered at points spaced one-half unit apart. The slopes vary according to the difference between the horizontal and vertical coordinates of each point.      Observe   Individually examine the slope field and identify at least two mathematical features that you consider significant.  Share your observations and develop a collective description of the slope field.     Analyze   Identify regions of the coordinate plane in which solutions must be increasing or decreasing.  Describe the collection of points at which solutions have horizontal tangents.  Identify collections of points at which solutions appear to have identical slopes.     Construct   Distribute the following initial conditions among your group members.   Sketch the corresponding solution curves directly on the slope field. Extend each curve in both directions as far as the graphical information reasonably permits.  Compare your sketches and explain how the slope segments guided their construction.        Reading a Slope Field (Continued)   Refer to the slope field and solution curves from the preceding investigation.    Compare   Compare the qualitative behavior of the four solution curves.  Which solutions appear to be increasing throughout the displayed interval? Which appear to change from increasing to decreasing or from decreasing to increasing?  Which solutions appear to have local extrema? Classify those extrema.     Conjecture   One of the solution curves may appear to be a straight line.  Use the graphical representation to propose an explicit formula for this solution.  What appears to happen to the other solutions as increases?     Evaluate   Three students make the following claims about the slope field.      Student A: A solution passing through a point where the slope is zero must have a local extremum.     Student B: The line containing all of the horizontal slope segments must itself be a solution.     Student C: All solutions appear to approach the same straight line as increases.     Discuss each claim. Determine which claims are supported by the graphical representation and which require additional mathematical justification.     Connect   The differential equation associated with the slope field is   Use the differential equation to justify your conclusions about increasing and decreasing behavior and horizontal tangents.  Verify whether your conjectured straight-line solution satisfies the differential equation.  Which of your earlier conjectures remain unproven?         Comparing Slope Fields   Consider the following four slope fields. Each represents a different first-order differential equation.   Four slope fields      Slope Field A      f(x,y)=x               A slope field with identical slopes along vertical lines. Segments tilt downward to the left of the vertical axis and upward to its right.       Slope Field B      f(x,y)=y               A slope field with identical slopes along horizontal lines. Segments tilt upward above the horizontal axis and downward below it.         Slope Field C      f(x,y)=x*y               A slope field with horizontal segments along both coordinate axes. Segments tilt upward in the first and third quadrants and downward in the second and fourth quadrants.       Slope Field D      f(x,y)=x+y               A slope field with identical slopes along downward-sloping diagonal lines. Horizontal segments occur along the diagonal through the origin.          Investigate   Assign each slope field to a member of your group.  Develop a mathematical description of your assigned slope field that could allow another person to distinguish it from the remaining slope fields.  Share your descriptions without initially identifying which slope field you investigated.        Comparing Slope Fields (Continued)   Classify   Organize your group's observations in the following table.    Characteristic  A  B  C  D    Locations of zero slopes        Regions of positive slopes        Regions of negative slopes        Identical slopes along horizontal lines?        Identical slopes along vertical lines?        Possible constant solutions?           Match   The four slope fields correspond to the following differential equations.                Match each differential equation with its corresponding slope field.  For each match, develop an argument that explains why the graphical characteristics are consistent with the selected differential equation and inconsistent with the remaining possibilities.     Evaluate   Which graphical characteristics were most useful in distinguishing among the four slope fields?  Would those characteristics alone have been sufficient to determine the differential equations if the four possibilities had not been provided?     Generalize   Describe the graphical characteristics you would expect from slope fields associated with differential equations of the following forms.     Which characteristics are guaranteed by the algebraic structure, and which depend on the particular functions involved?         Same Initial Condition, Different Behavior   Consider the following three slope fields. The point corresponding to the initial condition has been identified in each field.   Three slope fields     Field A      f(x,y)=2-y       (0,1)             A slope field whose slopes are identical along horizontal lines. The slopes become smaller as the vertical coordinate increases, reaching zero at a height of two. The point zero comma one is marked.       Field B      f(x,y)=y       (0,1)             A slope field whose slopes are identical along horizontal lines. The slopes become larger as the vertical coordinate increases. The point zero comma one is marked.       Field C      f(x,y)=1       (0,1)             A slope field in which every segment has slope one. The point zero comma one is marked.         Predict   Estimate the slope of each solution at its initial point.  Based only on the initial value and initial slope, what similarities would you expect the three solution curves to exhibit?     Construct   Distribute the slope fields among your group members.  Sketch the solution satisfying the given initial condition directly on each slope field.  Share your sketches and explain how the surrounding slope segments influence the behavior of each solution.     Compare   Compare the behavior of the three solutions as increases.  Which solution appears to increase at an increasing rate? Which appears to increase at a decreasing rate? Which appears to increase at a constant rate?  Which solutions appear to be bounded above? What graphical evidence supports your conjectures?        Same Initial Condition, Different Behavior (Continued)   Distinguish   A student makes the following claim:   Since the three solutions have the same initial value and the same initial derivative, they must represent the same function.   Develop a response to this claim using evidence from your graphical investigations.  What information does the slope field provide that the initial value and initial derivative alone do not?     Connect   The differential equations associated with Fields A, B, and C are, respectively,             Differentiate both sides of each differential equation with respect to .  Use the resulting expressions for to justify your conclusions about the concavity of the three solution curves near their initial points.     Evaluate   Three students make the following claims.      Student A: A solution with a positive derivative must be concave up.     Student B: A solution can be increasing while its derivative is decreasing.     Student C: A solution whose derivative approaches zero must approach a finite value.     Determine which claims are mathematically valid. Use examples or counterexamples to justify your conclusions.  You may use examples beyond the three provided slope fields.     Generalize   Explain the distinction between the value of a solution, the rate at which the solution changes, and the rate at which that rate of change changes.  How are these three quantities represented graphically?         Evaluating Candidate Solutions   Four students have proposed solution curves for the differential equation represented by the following slope field.     f(x,y)=x  g1(x)=x^2\/2-2  g2(x)=-x^2\/2+2  g3(x)=x^2\/2-1\/2  g4(x)=x\/2+1           A    B    C    D                A slope field with slopes depending only on the horizontal coordinate. Slopes are negative to the left of the vertical axis, zero along that axis, and positive to its right. Curve A is an upward-opening parabola with vertex at zero comma negative two. Curve B is a downward-opening parabola with vertex at zero comma two. Curve C is an upward-opening parabola with vertex at zero comma negative one-half. Curve D is an increasing straight line passing through zero comma one.      Evaluate   Individually examine the four proposed solution curves.  Determine which curves appear consistent with the slope field and which do not.  Discuss any disagreements within your group.     Justify   For each curve that your group considers inconsistent with the slope field, identify a specific point or region that provides evidence supporting your conclusion.  For each remaining curve, describe the graphical evidence supporting its classification.     Interpret   Is it possible to use a slope field to conclusively determine that a proposed function is not a solution?  Is it equally straightforward to conclusively determine that a proposed function is a solution? Explain.        Evaluating Candidate Solutions (Continued)   The following claims concern slope fields and solution curves in general, rather than a particular differential equation.    Discuss   Classify each claim as necessarily true, necessarily false, or dependent on additional information.      Claim A: A solution curve must have the slope indicated by the differential equation at every point through which it passes.     Claim B: A curve having the increasing and decreasing behavior indicated by a slope field must be a solution.     Claim C: Two distinct solution curves cannot intersect.     Claim D: A solution curve passing through several points where the slope is zero must be constant.     Claim E: A differentiable curve agreeing with every displayed slope segment through which it passes must be a solution.     Develop mathematical arguments supporting your classifications. Revise any incorrect claims to make them mathematically valid.     Investigate   Suppose that slope fields are constructed using only points whose coordinates are integers.  Consider the differential equations   Explain why the two differential equations produce identical slope segments at every sampled point.  Must their solutions be identical? Justify your conclusion.     Generalize   Explain the distinction between the derivative information provided by a differential equation and the derivative information displayed in a slope field.  How does this distinction affect the conclusions that can be drawn from a graphical representation?         Reverse-Engineering Slope Fields   In the preceding investigations, you examined graphical representations of differential equations. We now reverse this process.  Your instructor will assign your group one of the following challenges.      Challenge A   Construct a differential equation whose slope field has horizontal segments precisely along the line .     Challenge B   Construct a differential equation whose slope field has identical slopes along each vertical line but not along each horizontal line.       Challenge C   Construct a differential equation whose slope field has identical slopes along each horizontal line but not along each vertical line.     Challenge D   Construct a differential equation whose slope field has positive slopes in Quadrants II and IV and negative slopes in Quadrants I and III.       Challenge E   Construct a differential equation whose slope field has no horizontal segments and whose slopes depend on both variables.     Challenge F   Construct a differential equation whose slope field has horizontal segments precisely along the unit circle .       Construct   Develop a differential equation satisfying your assigned challenge.  Justify mathematically why its slope field must have the specified graphical characteristics.     Represent   Construct a graphical representation of your differential equation. Select points strategically to emphasize the characteristics specified in your challenge.  Sketch at least two possible solution curves and describe their qualitative behavior.        Reverse-Engineering Slope Fields (Continued)   Exchange and Review   Exchange your slope field and assigned challenge with another group, but do not provide your differential equation.  Examine the other group's graphical representation and propose a differential equation that could produce it.  Justify your proposal using graphical evidence.     Compare   Compare your proposed differential equation with the equation originally constructed by the other group.  If the equations differ, investigate whether both satisfy the assigned challenge and whether both are consistent with the displayed slope segments.     Extend   Return to your group's original differential equation.  Construct a different differential equation whose slope field has the same locations of positive, negative, and zero slopes.  Explain how the two slope fields would be similar and how they would differ.     Reflect   Does specifying a collection of qualitative characteristics uniquely determine a differential equation?  What additional graphical or numerical information might help distinguish among possible differential equations?         Developing a Collective Understanding   Draw upon your group's work throughout the preceding investigations to develop responses to the following questions.  Your responses should communicate mathematical ideas rather than simply describe computational procedures.     Explain the relationship among a differential equation, a slope field, an initial condition, and a solution curve.  What mathematical information does each representation provide?      Suppose that you are provided with a slope field but not its associated differential equation.  Develop a strategy for investigating the qualitative behavior of solutions represented by the slope field.  Identify the graphical features you would examine and explain why those features are mathematically meaningful.      Explain how a slope field can provide information about increasing and decreasing behavior, local extrema, concavity, and long-term behavior.  Which of these characteristics can be determined directly from individual slope segments? Which require examining how slopes change along a solution?      Explain the distinction between a mathematical conjecture based on a slope field and a conclusion established using the associated differential equation.  Provide an example from the preceding investigations that illustrates this distinction.      A student claims that studying a differential equation without determining an explicit solution is mathematically unproductive.  Develop a collective response to this claim using evidence from your group's investigations.  Your response should address both the usefulness and the limitations of slope fields as tools for understanding differential equations.      "
},
{
  "id": "worksheet-FO4-2-1",
  "level": "2",
  "url": "worksheet-FO4.html#worksheet-FO4-2-1",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   I can use a slope field to analyze the behaviors of solutions to a first-order differential equation.    "
},
{
  "id": "FO4-investigation-1",
  "level": "2",
  "url": "worksheet-FO4.html#FO4-investigation-1",
  "type": "Worksheet Exercise",
  "number": "2.4.1",
  "title": "From Differential Equations to Slope Fields.",
  "body": " From Differential Equations to Slope Fields   Consider the differential equation Although we do not know an explicit formula for a solution, the differential equation provides information about the derivative of any solution passing through a particular point.    Interpret   Suppose that is a solution satisfying .  What must be true about ? What does this tell you about the graph of near the point ? What information remains unknown?     Predict   Without computing slopes at individual points, identify regions of the coordinate plane in which solutions must have positive, negative, or zero derivatives.  Justify your predictions using the differential equation.     Construct   Distribute the integer-coordinate points on the following grid among your group members.  At each assigned point, determine the slope of a solution passing through that point. Represent the slope using a short line segment centered at the point.                A blank Cartesian coordinate grid extending from negative two to positive two along both axes, with gridlines at integer values.    Combine your results to produce a shared graphical representation of the differential equation.     Generalize   A graphical representation of a first-order differential equation consisting of short line segments indicating the slopes of possible solutions is called a slope field .  Explain what an individual line segment represents and what the collection of line segments represents. Does the slope field itself represent a solution to the differential equation?    "
},
{
  "id": "FO4-investigation-2",
  "level": "2",
  "url": "worksheet-FO4.html#FO4-investigation-2",
  "type": "Worksheet Exercise",
  "number": "2.4.2",
  "title": "Reading a Slope Field.",
  "body": " Reading a Slope Field   The following slope field represents a first-order differential equation. For now, investigate the slope field without using an algebraic representation of the differential equation.     f(x,y)=x-y               A Cartesian coordinate plane extending from negative three to positive three along both axes. Short line segments are centered at points spaced one-half unit apart. The slopes vary according to the difference between the horizontal and vertical coordinates of each point.      Observe   Individually examine the slope field and identify at least two mathematical features that you consider significant.  Share your observations and develop a collective description of the slope field.     Analyze   Identify regions of the coordinate plane in which solutions must be increasing or decreasing.  Describe the collection of points at which solutions have horizontal tangents.  Identify collections of points at which solutions appear to have identical slopes.     Construct   Distribute the following initial conditions among your group members.   Sketch the corresponding solution curves directly on the slope field. Extend each curve in both directions as far as the graphical information reasonably permits.  Compare your sketches and explain how the slope segments guided their construction.    "
},
{
  "id": "FO4-investigation-2-continued",
  "level": "2",
  "url": "worksheet-FO4.html#FO4-investigation-2-continued",
  "type": "Worksheet Exercise",
  "number": "2.4.3",
  "title": "Reading a Slope Field (Continued).",
  "body": " Reading a Slope Field (Continued)   Refer to the slope field and solution curves from the preceding investigation.    Compare   Compare the qualitative behavior of the four solution curves.  Which solutions appear to be increasing throughout the displayed interval? Which appear to change from increasing to decreasing or from decreasing to increasing?  Which solutions appear to have local extrema? Classify those extrema.     Conjecture   One of the solution curves may appear to be a straight line.  Use the graphical representation to propose an explicit formula for this solution.  What appears to happen to the other solutions as increases?     Evaluate   Three students make the following claims about the slope field.      Student A: A solution passing through a point where the slope is zero must have a local extremum.     Student B: The line containing all of the horizontal slope segments must itself be a solution.     Student C: All solutions appear to approach the same straight line as increases.     Discuss each claim. Determine which claims are supported by the graphical representation and which require additional mathematical justification.     Connect   The differential equation associated with the slope field is   Use the differential equation to justify your conclusions about increasing and decreasing behavior and horizontal tangents.  Verify whether your conjectured straight-line solution satisfies the differential equation.  Which of your earlier conjectures remain unproven?    "
},
{
  "id": "FO4-investigation-3",
  "level": "2",
  "url": "worksheet-FO4.html#FO4-investigation-3",
  "type": "Worksheet Exercise",
  "number": "2.4.4",
  "title": "Comparing Slope Fields.",
  "body": " Comparing Slope Fields   Consider the following four slope fields. Each represents a different first-order differential equation.   Four slope fields      Slope Field A      f(x,y)=x               A slope field with identical slopes along vertical lines. Segments tilt downward to the left of the vertical axis and upward to its right.       Slope Field B      f(x,y)=y               A slope field with identical slopes along horizontal lines. Segments tilt upward above the horizontal axis and downward below it.         Slope Field C      f(x,y)=x*y               A slope field with horizontal segments along both coordinate axes. Segments tilt upward in the first and third quadrants and downward in the second and fourth quadrants.       Slope Field D      f(x,y)=x+y               A slope field with identical slopes along downward-sloping diagonal lines. Horizontal segments occur along the diagonal through the origin.          Investigate   Assign each slope field to a member of your group.  Develop a mathematical description of your assigned slope field that could allow another person to distinguish it from the remaining slope fields.  Share your descriptions without initially identifying which slope field you investigated.    "
},
{
  "id": "FO4-investigation-3-continued",
  "level": "2",
  "url": "worksheet-FO4.html#FO4-investigation-3-continued",
  "type": "Worksheet Exercise",
  "number": "2.4.5",
  "title": "Comparing Slope Fields (Continued).",
  "body": " Comparing Slope Fields (Continued)   Classify   Organize your group's observations in the following table.    Characteristic  A  B  C  D    Locations of zero slopes        Regions of positive slopes        Regions of negative slopes        Identical slopes along horizontal lines?        Identical slopes along vertical lines?        Possible constant solutions?           Match   The four slope fields correspond to the following differential equations.                Match each differential equation with its corresponding slope field.  For each match, develop an argument that explains why the graphical characteristics are consistent with the selected differential equation and inconsistent with the remaining possibilities.     Evaluate   Which graphical characteristics were most useful in distinguishing among the four slope fields?  Would those characteristics alone have been sufficient to determine the differential equations if the four possibilities had not been provided?     Generalize   Describe the graphical characteristics you would expect from slope fields associated with differential equations of the following forms.     Which characteristics are guaranteed by the algebraic structure, and which depend on the particular functions involved?    "
},
{
  "id": "FO4-investigation-4",
  "level": "2",
  "url": "worksheet-FO4.html#FO4-investigation-4",
  "type": "Worksheet Exercise",
  "number": "2.4.6",
  "title": "Same Initial Condition, Different Behavior.",
  "body": " Same Initial Condition, Different Behavior   Consider the following three slope fields. The point corresponding to the initial condition has been identified in each field.   Three slope fields     Field A      f(x,y)=2-y       (0,1)             A slope field whose slopes are identical along horizontal lines. The slopes become smaller as the vertical coordinate increases, reaching zero at a height of two. The point zero comma one is marked.       Field B      f(x,y)=y       (0,1)             A slope field whose slopes are identical along horizontal lines. The slopes become larger as the vertical coordinate increases. The point zero comma one is marked.       Field C      f(x,y)=1       (0,1)             A slope field in which every segment has slope one. The point zero comma one is marked.         Predict   Estimate the slope of each solution at its initial point.  Based only on the initial value and initial slope, what similarities would you expect the three solution curves to exhibit?     Construct   Distribute the slope fields among your group members.  Sketch the solution satisfying the given initial condition directly on each slope field.  Share your sketches and explain how the surrounding slope segments influence the behavior of each solution.     Compare   Compare the behavior of the three solutions as increases.  Which solution appears to increase at an increasing rate? Which appears to increase at a decreasing rate? Which appears to increase at a constant rate?  Which solutions appear to be bounded above? What graphical evidence supports your conjectures?    "
},
{
  "id": "FO4-investigation-4-continued",
  "level": "2",
  "url": "worksheet-FO4.html#FO4-investigation-4-continued",
  "type": "Worksheet Exercise",
  "number": "2.4.7",
  "title": "Same Initial Condition, Different Behavior (Continued).",
  "body": " Same Initial Condition, Different Behavior (Continued)   Distinguish   A student makes the following claim:   Since the three solutions have the same initial value and the same initial derivative, they must represent the same function.   Develop a response to this claim using evidence from your graphical investigations.  What information does the slope field provide that the initial value and initial derivative alone do not?     Connect   The differential equations associated with Fields A, B, and C are, respectively,             Differentiate both sides of each differential equation with respect to .  Use the resulting expressions for to justify your conclusions about the concavity of the three solution curves near their initial points.     Evaluate   Three students make the following claims.      Student A: A solution with a positive derivative must be concave up.     Student B: A solution can be increasing while its derivative is decreasing.     Student C: A solution whose derivative approaches zero must approach a finite value.     Determine which claims are mathematically valid. Use examples or counterexamples to justify your conclusions.  You may use examples beyond the three provided slope fields.     Generalize   Explain the distinction between the value of a solution, the rate at which the solution changes, and the rate at which that rate of change changes.  How are these three quantities represented graphically?    "
},
{
  "id": "FO4-investigation-5",
  "level": "2",
  "url": "worksheet-FO4.html#FO4-investigation-5",
  "type": "Worksheet Exercise",
  "number": "2.4.8",
  "title": "Evaluating Candidate Solutions.",
  "body": " Evaluating Candidate Solutions   Four students have proposed solution curves for the differential equation represented by the following slope field.     f(x,y)=x  g1(x)=x^2\/2-2  g2(x)=-x^2\/2+2  g3(x)=x^2\/2-1\/2  g4(x)=x\/2+1           A    B    C    D                A slope field with slopes depending only on the horizontal coordinate. Slopes are negative to the left of the vertical axis, zero along that axis, and positive to its right. Curve A is an upward-opening parabola with vertex at zero comma negative two. Curve B is a downward-opening parabola with vertex at zero comma two. Curve C is an upward-opening parabola with vertex at zero comma negative one-half. Curve D is an increasing straight line passing through zero comma one.      Evaluate   Individually examine the four proposed solution curves.  Determine which curves appear consistent with the slope field and which do not.  Discuss any disagreements within your group.     Justify   For each curve that your group considers inconsistent with the slope field, identify a specific point or region that provides evidence supporting your conclusion.  For each remaining curve, describe the graphical evidence supporting its classification.     Interpret   Is it possible to use a slope field to conclusively determine that a proposed function is not a solution?  Is it equally straightforward to conclusively determine that a proposed function is a solution? Explain.    "
},
{
  "id": "FO4-investigation-5-continued",
  "level": "2",
  "url": "worksheet-FO4.html#FO4-investigation-5-continued",
  "type": "Worksheet Exercise",
  "number": "2.4.9",
  "title": "Evaluating Candidate Solutions (Continued).",
  "body": " Evaluating Candidate Solutions (Continued)   The following claims concern slope fields and solution curves in general, rather than a particular differential equation.    Discuss   Classify each claim as necessarily true, necessarily false, or dependent on additional information.      Claim A: A solution curve must have the slope indicated by the differential equation at every point through which it passes.     Claim B: A curve having the increasing and decreasing behavior indicated by a slope field must be a solution.     Claim C: Two distinct solution curves cannot intersect.     Claim D: A solution curve passing through several points where the slope is zero must be constant.     Claim E: A differentiable curve agreeing with every displayed slope segment through which it passes must be a solution.     Develop mathematical arguments supporting your classifications. Revise any incorrect claims to make them mathematically valid.     Investigate   Suppose that slope fields are constructed using only points whose coordinates are integers.  Consider the differential equations   Explain why the two differential equations produce identical slope segments at every sampled point.  Must their solutions be identical? Justify your conclusion.     Generalize   Explain the distinction between the derivative information provided by a differential equation and the derivative information displayed in a slope field.  How does this distinction affect the conclusions that can be drawn from a graphical representation?    "
},
{
  "id": "FO4-investigation-6",
  "level": "2",
  "url": "worksheet-FO4.html#FO4-investigation-6",
  "type": "Worksheet Exercise",
  "number": "2.4.10",
  "title": "Reverse-Engineering Slope Fields.",
  "body": " Reverse-Engineering Slope Fields   In the preceding investigations, you examined graphical representations of differential equations. We now reverse this process.  Your instructor will assign your group one of the following challenges.      Challenge A   Construct a differential equation whose slope field has horizontal segments precisely along the line .     Challenge B   Construct a differential equation whose slope field has identical slopes along each vertical line but not along each horizontal line.       Challenge C   Construct a differential equation whose slope field has identical slopes along each horizontal line but not along each vertical line.     Challenge D   Construct a differential equation whose slope field has positive slopes in Quadrants II and IV and negative slopes in Quadrants I and III.       Challenge E   Construct a differential equation whose slope field has no horizontal segments and whose slopes depend on both variables.     Challenge F   Construct a differential equation whose slope field has horizontal segments precisely along the unit circle .       Construct   Develop a differential equation satisfying your assigned challenge.  Justify mathematically why its slope field must have the specified graphical characteristics.     Represent   Construct a graphical representation of your differential equation. Select points strategically to emphasize the characteristics specified in your challenge.  Sketch at least two possible solution curves and describe their qualitative behavior.    "
},
{
  "id": "FO4-investigation-6-continued",
  "level": "2",
  "url": "worksheet-FO4.html#FO4-investigation-6-continued",
  "type": "Worksheet Exercise",
  "number": "2.4.11",
  "title": "Reverse-Engineering Slope Fields (Continued).",
  "body": " Reverse-Engineering Slope Fields (Continued)   Exchange and Review   Exchange your slope field and assigned challenge with another group, but do not provide your differential equation.  Examine the other group's graphical representation and propose a differential equation that could produce it.  Justify your proposal using graphical evidence.     Compare   Compare your proposed differential equation with the equation originally constructed by the other group.  If the equations differ, investigate whether both satisfy the assigned challenge and whether both are consistent with the displayed slope segments.     Extend   Return to your group's original differential equation.  Construct a different differential equation whose slope field has the same locations of positive, negative, and zero slopes.  Explain how the two slope fields would be similar and how they would differ.     Reflect   Does specifying a collection of qualitative characteristics uniquely determine a differential equation?  What additional graphical or numerical information might help distinguish among possible differential equations?    "
},
{
  "id": "FO4-synthesis",
  "level": "2",
  "url": "worksheet-FO4.html#FO4-synthesis",
  "type": "Worksheet Exercise",
  "number": "2.4.12",
  "title": "Developing a Collective Understanding.",
  "body": " Developing a Collective Understanding   Draw upon your group's work throughout the preceding investigations to develop responses to the following questions.  Your responses should communicate mathematical ideas rather than simply describe computational procedures.     Explain the relationship among a differential equation, a slope field, an initial condition, and a solution curve.  What mathematical information does each representation provide?      Suppose that you are provided with a slope field but not its associated differential equation.  Develop a strategy for investigating the qualitative behavior of solutions represented by the slope field.  Identify the graphical features you would examine and explain why those features are mathematically meaningful.      Explain how a slope field can provide information about increasing and decreasing behavior, local extrema, concavity, and long-term behavior.  Which of these characteristics can be determined directly from individual slope segments? Which require examining how slopes change along a solution?      Explain the distinction between a mathematical conjecture based on a slope field and a conclusion established using the associated differential equation.  Provide an example from the preceding investigations that illustrates this distinction.      A student claims that studying a differential equation without determining an explicit solution is mathematically unproductive.  Develop a collective response to this claim using evidence from your group's investigations.  Your response should address both the usefulness and the limitations of slope fields as tools for understanding differential equations.    "
},
{
  "id": "worksheet-FO5",
  "level": "1",
  "url": "worksheet-FO5.html",
  "type": "Worksheet",
  "number": "2.5",
  "title": "FO5: Equilibrium Points &amp; Autonomous Equations",
  "body": " FO5: Equilibrium Points & Autonomous Equations      I can determine the equilibrium solutions of autonomous differential equations and use a phase line (and associated terminology) to describe their behavior.     In our previous investigations, we used slope fields to reason about the behavior of solutions to differential equations without determining explicit formulas for those solutions.  Throughout these investigations, your group will examine a particular class of differential equations for which qualitative information can be represented in a substantially simpler way.  Your group should develop shared graphical representations, mathematical conjectures, and arguments supporting those conjectures. Everyone should be prepared to explain the reasoning behind the group's conclusions.      Recognizing Autonomous Differential Equations   Consider the following six differential equations.    A:   B:   C:     D:   E:   F:       Classify   Organize the differential equations into groups according to their mathematical structure.  Compare the classification systems proposed by members of your group. Develop a shared classification system and explain the criteria used to distinguish among your categories.     Predict   Suppose that and are solutions to the same differential equation and satisfy   For each differential equation, determine whether .  For which equations is knowing the value of a solution sufficient to determine its derivative, regardless of the value of the independent variable?     Conjecture   Predict how the slope fields associated with these differential equations might reflect the algebraic characteristics identified by your group.  What graphical characteristics would allow you to distinguish equations for which the derivative depends only on the dependent variable?        Recognizing Autonomous Differential Equations (Continued)   The following six slope fields correspond to the differential equations from the preceding page.      f1(t,y)=t+y  f2(t,y)=y^2-4  f3(t,y)=3  f4(t,y)=t*y  f5(t,y)=y-2  f6(t,y)=t-2       Field 1       Field 2       Field 3       Field 4       Field 5       Field 6                Match   Match each differential equation with its corresponding slope field.  Justify each match using the algebraic structure of the differential equation and the graphical characteristics of the slope field.     Formalize   A first-order differential equation is called an autonomous differential equation if it can be expressed in the form   Identify the autonomous differential equations from the preceding investigation.  Explain how this definition relates to your group's original classification system.     Generalize   Explain why examining the slope segments along a single vertical line is sufficient to recover the displayed slope information in an autonomous slope field.  What makes this possible for autonomous differential equations but not generally possible for nonautonomous differential equations?         From Slope Fields to Phase Lines   Consider the autonomous differential equation       f(t,y)=y*(4-y)                        Observe   Identify any horizontal lines that could represent solutions to the differential equation.  Explain how the slope field supports your conclusions. Verify your proposed solutions algebraically.     Predict   Distribute the following initial conditions among your group members.   Sketch the corresponding solution curves directly on the slope field.  Compare the increasing and decreasing behavior of the four solutions.     Formalize   An equilibrium solution of an autonomous differential equation is a constant solution .  Explain why finding the zeros of determines all equilibrium solutions of .        From Slope Fields to Phase Lines (Continued)   Represent   Recall the differential equation   On the vertical number line provided below, identify the equilibrium values.  Use upward-pointing arrows to represent intervals on which solutions increase and downward-pointing arrows to represent intervals on which solutions decrease.       f(t,y)=y*(4-y)                             ${k}     y            This graphical representation of an autonomous differential equation is called a phase line .     Connect   Explain the relationship between the signs of , the orientations of the slope segments, and the directions of the arrows on the phase line.     Evaluate   A student makes the following claim.   A phase line contains all of the information contained in a slope field for an autonomous differential equation.   Develop a response to this claim. Identify information retained by the phase line and information that is no longer represented.         Classifying Equilibrium Solutions   Each of the following phase lines represents an autonomous differential equation having exactly one equilibrium solution, .           c     A       c     B       c     C       c     D                Investigate   Assign each phase line to a member of your group.  Describe the forward behavior of solutions whose initial values are slightly above or slightly below the equilibrium value.  Sketch representative solution curves for your assigned phase line on a separate coordinate plane.     Compare   Organize your group's observations in the following table.    Phase line  Behavior from below  Behavior from above    A      B      C      D         Classify   Develop a classification system for the equilibrium solutions based on the behavior of nearby solutions.  Which equilibrium solutions should belong to the same classification? Justify your reasoning.        Classifying Equilibrium Solutions (Continued)   For isolated equilibrium solutions of autonomous differential equations satisfying the usual existence and uniqueness conditions, we use the following terminology.    An equilibrium solution is called stable or a sink if sufficiently nearby solutions remain nearby and approach the equilibrium as time increases.    An equilibrium solution is said to be unstable or a source if solutions starting arbitrarily close to the equilibrium can eventually leave a fixed neighborhood of it.    An isolated equilibrium solution is semistable or a node if nearby solutions approach the equilibrium from one side and move away from it on the other side.    In our phase-line classifications, we distinguish semistable equilibria from equilibria that repel solutions on both sides, although semistable equilibria are unstable in the formal two-sided sense.    Formalize   Classify each equilibrium from the preceding investigation using the terminology introduced above.  Explain how these classifications relate to the classification system developed by your group.     Match   The four phase lines correspond to the following differential equations, with .            Match each differential equation with its corresponding phase line. Support each match with an algebraic argument.     Generalize   A student claims that the stability of an equilibrium solution can be determined simply by finding the zeros of .  Use the preceding differential equations to evaluate this claim. What additional mathematical information is necessary?         Predicting the Behavior of Solutions   Consider the autonomous differential equation     Predict   Determine all equilibrium solutions.  Is knowing the locations of the equilibrium values sufficient to predict the behavior of nearby solutions?     Investigate   Distribute the intervals determined by the equilibrium values among your group members.  Determine the sign of on each interval. Combine your results to complete the phase line below.           ${k}     y           Classify each equilibrium solution and justify your classifications.     Conjecture   Suppose that the initial value of a solution lies between two consecutive equilibrium values.  What restrictions do you expect this to impose on the subsequent behavior of the solution?  Can the solution cross either equilibrium solution? Explain your reasoning.        Predicting the Behavior of Solutions (Continued)   Analyze   Distribute the initial conditions in the following table among your group members.  Describe the qualitative behavior of each solution on its maximal forward interval of existence.     Monotonicity  Bounded above?  Bounded below?  Forward behavior                                                        Represent   Sketch all seven solution curves on the shared coordinate plane below without explicitly solving the differential equation.                       Your sketches should communicate the locations of equilibrium solutions, increasing and decreasing behavior, and the relationships among neighboring solutions.  Do not assume that every solution exists for all future time.        Evaluating Claims About Autonomous Equations   Assume throughout this investigation that is continuously differentiable and that is defined for all real values of .    Evaluate Claim A    Every solution to an autonomous differential equation must approach an equilibrium solution.   Determine whether this claim is mathematically valid. Provide a justification or counterexample.     Evaluate Claim B    A solution whose initial value lies strictly between two consecutive equilibrium values must remain strictly between those values throughout its interval of existence.   Explain how the uniqueness of solutions relates to this claim.  What would happen if a nonconstant solution intersected an equilibrium solution?     Evaluate Claim C    If a solution exists for all future time, is increasing, and is bounded above, then it must approach an equilibrium value.   Suppose that the solution approaches a finite value .  What would happen to the solution if ? What if ?  Use your reasoning to determine what must be true about .     Generalize   Develop a corresponding statement for decreasing solutions that are bounded below.         Changing the Differential Equation   Consider the family of autonomous differential equations where is a real-valued parameter.    Predict   Discuss how changing the value of might affect the number, locations, and classifications of equilibrium solutions.     Investigate   Distribute the following parameter values among your group members.   For each parameter value, determine the equilibrium solutions and complete the corresponding phase line.           \\mu=${j}      ${k}                 Compare   Combine your group's results in the following table.     Number of equilibria  Equilibrium values  Classifications                                        Changing the Differential Equation (Continued)   Generalize   Rather than investigating additional individual values of , determine the equilibrium solutions and their classifications for each of the following cases.   Justify why these three cases are sufficient to describe the equilibrium behavior of the entire family of differential equations.     Represent   The following coordinate plane represents the parameter on the horizontal axis and equilibrium values on the vertical axis.                  Represent the locations of all equilibrium solutions as functions of .  Use solid curves to represent asymptotically stable equilibria and dashed curves to represent unstable equilibria.     Reflect   Explain what happens to the equilibrium solutions as passes through zero.  A qualitative change in the behavior of a differential equation resulting from a change in a parameter is called a bifurcation .  Explain how this terminology relates to your investigation.         Reverse-Engineering Phase Lines   In the preceding investigations, you constructed phase lines associated with autonomous differential equations.  We now reverse this process. Your instructor will assign your group one of the following phase lines.           0     A       0     B       0     C       -1    1      D       -1    1      E       -2    0    2       F                  Construct   Construct a polynomial autonomous differential equation whose phase line agrees with your assigned phase line.  Provide a mathematical argument establishing that your differential equation satisfies all of the specified graphical characteristics.     Exchange and Review   Exchange your differential equation with another group without providing your assigned phase line.  Construct the phase line associated with the other group's differential equation.  Compare your result with their original phase line and resolve any discrepancies.        Reverse-Engineering Phase Lines (Continued)   Extend   Construct a second polynomial differential equation having exactly the same phase line as your first differential equation.  Justify why the two phase lines are identical.  Must the two differential equations have the same solution curves?     Investigate   Consider the following family of differential equations, where is a positive integer.   Distribute several different values of among your group members.  Construct the corresponding phase lines and compare the classifications of the equilibrium solution.  Repeat the investigation for      Generalize   Develop a conjecture concerning the relationship between the multiplicity of a root of a polynomial and the classification of the corresponding equilibrium solution of .  Address the following questions in your conjecture.   What happens to the sign of at a root of even multiplicity?    What happens to the sign of at a root of odd multiplicity?    Is multiplicity alone sufficient to distinguish an asymptotically stable equilibrium from an unstable equilibrium?            Developing a Collective Understanding   Draw upon your group's work throughout the preceding investigations to develop responses to the following questions.  Your responses should communicate mathematical ideas rather than simply describe computational procedures.     Explain why autonomous differential equations can be represented using phase lines.  What properties of autonomous differential equations make this representation possible?      Explain the relationship among a zero of , an equilibrium solution of , and a horizontal solution curve in the corresponding slope field.      Explain how the behavior of near an equilibrium value determines the classification of the equilibrium solution.  Include the meanings of asymptotically stable, unstable, and semistable equilibria in your explanation.      Develop a strategy for predicting the qualitative behavior of a solution to an autonomous differential equation when an initial condition is provided.  Explain the role of equilibrium solutions, signs of derivatives, and uniqueness of solutions in your strategy.      A student claims that two autonomous differential equations having identical phase lines must have identical solutions.  Evaluate this claim and explain what mathematical information a phase line retains and what information it omits.  Support your response with an example or counterexample.      "
},
{
  "id": "worksheet-FO5-2-1",
  "level": "2",
  "url": "worksheet-FO5.html#worksheet-FO5-2-1",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   I can determine the equilibrium solutions of autonomous differential equations and use a phase line (and associated terminology) to describe their behavior.    "
},
{
  "id": "FO5-investigation-1",
  "level": "2",
  "url": "worksheet-FO5.html#FO5-investigation-1",
  "type": "Worksheet Exercise",
  "number": "2.5.1",
  "title": "Recognizing Autonomous Differential Equations.",
  "body": " Recognizing Autonomous Differential Equations   Consider the following six differential equations.    A:   B:   C:     D:   E:   F:       Classify   Organize the differential equations into groups according to their mathematical structure.  Compare the classification systems proposed by members of your group. Develop a shared classification system and explain the criteria used to distinguish among your categories.     Predict   Suppose that and are solutions to the same differential equation and satisfy   For each differential equation, determine whether .  For which equations is knowing the value of a solution sufficient to determine its derivative, regardless of the value of the independent variable?     Conjecture   Predict how the slope fields associated with these differential equations might reflect the algebraic characteristics identified by your group.  What graphical characteristics would allow you to distinguish equations for which the derivative depends only on the dependent variable?    "
},
{
  "id": "FO5-investigation-1-continued",
  "level": "2",
  "url": "worksheet-FO5.html#FO5-investigation-1-continued",
  "type": "Worksheet Exercise",
  "number": "2.5.2",
  "title": "Recognizing Autonomous Differential Equations (Continued).",
  "body": " Recognizing Autonomous Differential Equations (Continued)   The following six slope fields correspond to the differential equations from the preceding page.      f1(t,y)=t+y  f2(t,y)=y^2-4  f3(t,y)=3  f4(t,y)=t*y  f5(t,y)=y-2  f6(t,y)=t-2       Field 1       Field 2       Field 3       Field 4       Field 5       Field 6                Match   Match each differential equation with its corresponding slope field.  Justify each match using the algebraic structure of the differential equation and the graphical characteristics of the slope field.     Formalize   A first-order differential equation is called an autonomous differential equation if it can be expressed in the form   Identify the autonomous differential equations from the preceding investigation.  Explain how this definition relates to your group's original classification system.     Generalize   Explain why examining the slope segments along a single vertical line is sufficient to recover the displayed slope information in an autonomous slope field.  What makes this possible for autonomous differential equations but not generally possible for nonautonomous differential equations?    "
},
{
  "id": "FO5-investigation-2",
  "level": "2",
  "url": "worksheet-FO5.html#FO5-investigation-2",
  "type": "Worksheet Exercise",
  "number": "2.5.3",
  "title": "From Slope Fields to Phase Lines.",
  "body": " From Slope Fields to Phase Lines   Consider the autonomous differential equation       f(t,y)=y*(4-y)                        Observe   Identify any horizontal lines that could represent solutions to the differential equation.  Explain how the slope field supports your conclusions. Verify your proposed solutions algebraically.     Predict   Distribute the following initial conditions among your group members.   Sketch the corresponding solution curves directly on the slope field.  Compare the increasing and decreasing behavior of the four solutions.     Formalize   An equilibrium solution of an autonomous differential equation is a constant solution .  Explain why finding the zeros of determines all equilibrium solutions of .    "
},
{
  "id": "FO5-investigation-2-continued",
  "level": "2",
  "url": "worksheet-FO5.html#FO5-investigation-2-continued",
  "type": "Worksheet Exercise",
  "number": "2.5.4",
  "title": "From Slope Fields to Phase Lines (Continued).",
  "body": " From Slope Fields to Phase Lines (Continued)   Represent   Recall the differential equation   On the vertical number line provided below, identify the equilibrium values.  Use upward-pointing arrows to represent intervals on which solutions increase and downward-pointing arrows to represent intervals on which solutions decrease.       f(t,y)=y*(4-y)                             ${k}     y            This graphical representation of an autonomous differential equation is called a phase line .     Connect   Explain the relationship between the signs of , the orientations of the slope segments, and the directions of the arrows on the phase line.     Evaluate   A student makes the following claim.   A phase line contains all of the information contained in a slope field for an autonomous differential equation.   Develop a response to this claim. Identify information retained by the phase line and information that is no longer represented.    "
},
{
  "id": "FO5-investigation-3",
  "level": "2",
  "url": "worksheet-FO5.html#FO5-investigation-3",
  "type": "Worksheet Exercise",
  "number": "2.5.5",
  "title": "Classifying Equilibrium Solutions.",
  "body": " Classifying Equilibrium Solutions   Each of the following phase lines represents an autonomous differential equation having exactly one equilibrium solution, .           c     A       c     B       c     C       c     D                Investigate   Assign each phase line to a member of your group.  Describe the forward behavior of solutions whose initial values are slightly above or slightly below the equilibrium value.  Sketch representative solution curves for your assigned phase line on a separate coordinate plane.     Compare   Organize your group's observations in the following table.    Phase line  Behavior from below  Behavior from above    A      B      C      D         Classify   Develop a classification system for the equilibrium solutions based on the behavior of nearby solutions.  Which equilibrium solutions should belong to the same classification? Justify your reasoning.    "
},
{
  "id": "FO5-investigation-3-continued",
  "level": "2",
  "url": "worksheet-FO5.html#FO5-investigation-3-continued",
  "type": "Worksheet Exercise",
  "number": "2.5.6",
  "title": "Classifying Equilibrium Solutions (Continued).",
  "body": " Classifying Equilibrium Solutions (Continued)   For isolated equilibrium solutions of autonomous differential equations satisfying the usual existence and uniqueness conditions, we use the following terminology.    An equilibrium solution is called stable or a sink if sufficiently nearby solutions remain nearby and approach the equilibrium as time increases.    An equilibrium solution is said to be unstable or a source if solutions starting arbitrarily close to the equilibrium can eventually leave a fixed neighborhood of it.    An isolated equilibrium solution is semistable or a node if nearby solutions approach the equilibrium from one side and move away from it on the other side.    In our phase-line classifications, we distinguish semistable equilibria from equilibria that repel solutions on both sides, although semistable equilibria are unstable in the formal two-sided sense.    Formalize   Classify each equilibrium from the preceding investigation using the terminology introduced above.  Explain how these classifications relate to the classification system developed by your group.     Match   The four phase lines correspond to the following differential equations, with .            Match each differential equation with its corresponding phase line. Support each match with an algebraic argument.     Generalize   A student claims that the stability of an equilibrium solution can be determined simply by finding the zeros of .  Use the preceding differential equations to evaluate this claim. What additional mathematical information is necessary?    "
},
{
  "id": "FO5-investigation-4",
  "level": "2",
  "url": "worksheet-FO5.html#FO5-investigation-4",
  "type": "Worksheet Exercise",
  "number": "2.5.7",
  "title": "Predicting the Behavior of Solutions.",
  "body": " Predicting the Behavior of Solutions   Consider the autonomous differential equation     Predict   Determine all equilibrium solutions.  Is knowing the locations of the equilibrium values sufficient to predict the behavior of nearby solutions?     Investigate   Distribute the intervals determined by the equilibrium values among your group members.  Determine the sign of on each interval. Combine your results to complete the phase line below.           ${k}     y           Classify each equilibrium solution and justify your classifications.     Conjecture   Suppose that the initial value of a solution lies between two consecutive equilibrium values.  What restrictions do you expect this to impose on the subsequent behavior of the solution?  Can the solution cross either equilibrium solution? Explain your reasoning.    "
},
{
  "id": "FO5-investigation-4-continued",
  "level": "2",
  "url": "worksheet-FO5.html#FO5-investigation-4-continued",
  "type": "Worksheet Exercise",
  "number": "2.5.8",
  "title": "Predicting the Behavior of Solutions (Continued).",
  "body": " Predicting the Behavior of Solutions (Continued)   Analyze   Distribute the initial conditions in the following table among your group members.  Describe the qualitative behavior of each solution on its maximal forward interval of existence.     Monotonicity  Bounded above?  Bounded below?  Forward behavior                                                        Represent   Sketch all seven solution curves on the shared coordinate plane below without explicitly solving the differential equation.                       Your sketches should communicate the locations of equilibrium solutions, increasing and decreasing behavior, and the relationships among neighboring solutions.  Do not assume that every solution exists for all future time.    "
},
{
  "id": "FO5-investigation-4-claims",
  "level": "2",
  "url": "worksheet-FO5.html#FO5-investigation-4-claims",
  "type": "Worksheet Exercise",
  "number": "2.5.9",
  "title": "Evaluating Claims About Autonomous Equations.",
  "body": " Evaluating Claims About Autonomous Equations   Assume throughout this investigation that is continuously differentiable and that is defined for all real values of .    Evaluate Claim A    Every solution to an autonomous differential equation must approach an equilibrium solution.   Determine whether this claim is mathematically valid. Provide a justification or counterexample.     Evaluate Claim B    A solution whose initial value lies strictly between two consecutive equilibrium values must remain strictly between those values throughout its interval of existence.   Explain how the uniqueness of solutions relates to this claim.  What would happen if a nonconstant solution intersected an equilibrium solution?     Evaluate Claim C    If a solution exists for all future time, is increasing, and is bounded above, then it must approach an equilibrium value.   Suppose that the solution approaches a finite value .  What would happen to the solution if ? What if ?  Use your reasoning to determine what must be true about .     Generalize   Develop a corresponding statement for decreasing solutions that are bounded below.    "
},
{
  "id": "FO5-investigation-5",
  "level": "2",
  "url": "worksheet-FO5.html#FO5-investigation-5",
  "type": "Worksheet Exercise",
  "number": "2.5.10",
  "title": "Changing the Differential Equation.",
  "body": " Changing the Differential Equation   Consider the family of autonomous differential equations where is a real-valued parameter.    Predict   Discuss how changing the value of might affect the number, locations, and classifications of equilibrium solutions.     Investigate   Distribute the following parameter values among your group members.   For each parameter value, determine the equilibrium solutions and complete the corresponding phase line.           \\mu=${j}      ${k}                 Compare   Combine your group's results in the following table.     Number of equilibria  Equilibrium values  Classifications                                    "
},
{
  "id": "FO5-investigation-5-continued",
  "level": "2",
  "url": "worksheet-FO5.html#FO5-investigation-5-continued",
  "type": "Worksheet Exercise",
  "number": "2.5.11",
  "title": "Changing the Differential Equation (Continued).",
  "body": " Changing the Differential Equation (Continued)   Generalize   Rather than investigating additional individual values of , determine the equilibrium solutions and their classifications for each of the following cases.   Justify why these three cases are sufficient to describe the equilibrium behavior of the entire family of differential equations.     Represent   The following coordinate plane represents the parameter on the horizontal axis and equilibrium values on the vertical axis.                  Represent the locations of all equilibrium solutions as functions of .  Use solid curves to represent asymptotically stable equilibria and dashed curves to represent unstable equilibria.     Reflect   Explain what happens to the equilibrium solutions as passes through zero.  A qualitative change in the behavior of a differential equation resulting from a change in a parameter is called a bifurcation .  Explain how this terminology relates to your investigation.    "
},
{
  "id": "FO5-investigation-6",
  "level": "2",
  "url": "worksheet-FO5.html#FO5-investigation-6",
  "type": "Worksheet Exercise",
  "number": "2.5.12",
  "title": "Reverse-Engineering Phase Lines.",
  "body": " Reverse-Engineering Phase Lines   In the preceding investigations, you constructed phase lines associated with autonomous differential equations.  We now reverse this process. Your instructor will assign your group one of the following phase lines.           0     A       0     B       0     C       -1    1      D       -1    1      E       -2    0    2       F                  Construct   Construct a polynomial autonomous differential equation whose phase line agrees with your assigned phase line.  Provide a mathematical argument establishing that your differential equation satisfies all of the specified graphical characteristics.     Exchange and Review   Exchange your differential equation with another group without providing your assigned phase line.  Construct the phase line associated with the other group's differential equation.  Compare your result with their original phase line and resolve any discrepancies.    "
},
{
  "id": "FO5-investigation-6-continued",
  "level": "2",
  "url": "worksheet-FO5.html#FO5-investigation-6-continued",
  "type": "Worksheet Exercise",
  "number": "2.5.13",
  "title": "Reverse-Engineering Phase Lines (Continued).",
  "body": " Reverse-Engineering Phase Lines (Continued)   Extend   Construct a second polynomial differential equation having exactly the same phase line as your first differential equation.  Justify why the two phase lines are identical.  Must the two differential equations have the same solution curves?     Investigate   Consider the following family of differential equations, where is a positive integer.   Distribute several different values of among your group members.  Construct the corresponding phase lines and compare the classifications of the equilibrium solution.  Repeat the investigation for      Generalize   Develop a conjecture concerning the relationship between the multiplicity of a root of a polynomial and the classification of the corresponding equilibrium solution of .  Address the following questions in your conjecture.   What happens to the sign of at a root of even multiplicity?    What happens to the sign of at a root of odd multiplicity?    Is multiplicity alone sufficient to distinguish an asymptotically stable equilibrium from an unstable equilibrium?       "
},
{
  "id": "FO5-synthesis",
  "level": "2",
  "url": "worksheet-FO5.html#FO5-synthesis",
  "type": "Worksheet Exercise",
  "number": "2.5.14",
  "title": "Developing a Collective Understanding.",
  "body": " Developing a Collective Understanding   Draw upon your group's work throughout the preceding investigations to develop responses to the following questions.  Your responses should communicate mathematical ideas rather than simply describe computational procedures.     Explain why autonomous differential equations can be represented using phase lines.  What properties of autonomous differential equations make this representation possible?      Explain the relationship among a zero of , an equilibrium solution of , and a horizontal solution curve in the corresponding slope field.      Explain how the behavior of near an equilibrium value determines the classification of the equilibrium solution.  Include the meanings of asymptotically stable, unstable, and semistable equilibria in your explanation.      Develop a strategy for predicting the qualitative behavior of a solution to an autonomous differential equation when an initial condition is provided.  Explain the role of equilibrium solutions, signs of derivatives, and uniqueness of solutions in your strategy.      A student claims that two autonomous differential equations having identical phase lines must have identical solutions.  Evaluate this claim and explain what mathematical information a phase line retains and what information it omits.  Support your response with an example or counterexample.    "
},
{
  "id": "worksheet-FO6",
  "level": "1",
  "url": "worksheet-FO6.html",
  "type": "Worksheet",
  "number": "2.6",
  "title": "FO6: Applications of First-Order Differential Equations",
  "body": " FO6: Applications of First-Order Differential Equations      I can solve applied problems resulting from first-order differential equations.     Throughout the preceding investigations, we have developed techniques for solving differential equations and analyzing the behavior of their solutions.  In these investigations, your group will construct differential equations from descriptions of physical situations, investigate their solutions, and interpret the mathematical results within the original situations.  As you work, distinguish between the assumptions used to construct a model and the mathematical conclusions that follow from those assumptions.      Modeling Changes in Temperature   A cup of water initially has a temperature of C and is placed in a room maintained at a temperature of C.  Assume that the rate of change of the water's temperature is proportional to the difference between its temperature and the temperature of its surroundings, with the change directed toward the surrounding temperature.  Let represent the temperature of the water, measured in degrees Celsius, after minutes.    Predict   Describe how you expect the temperature of the water to change over time.  Do you expect the temperature to decrease at a constant rate? Explain your reasoning.     Construct   Introduce a positive proportionality constant and construct an initial value problem representing the situation.  Explain the meaning of each term in your differential equation and determine the units of .     Analyze   Determine the equilibrium solution of your differential equation.  Construct a phase line and explain how it supports or contradicts your group's initial predictions.     Solve   Solve the initial value problem using an appropriate technique. Express your solution in terms of the unknown parameter .        Interpreting the Temperature Model   After ten minutes, the temperature of the water is measured to be C.    Determine   Use the additional temperature measurement to determine the proportionality constant .  Explain the different roles played by the initial temperature and the additional temperature measurement.     Apply   Determine when the temperature of the water will reach C.     Represent   Sketch the temperature function on the coordinate plane below. Include the equilibrium temperature in your representation.         (0,90)    (10,55)               Evaluate   According to the mathematical model, will the water ever reach exactly the temperature of the room in a finite amount of time?  Discuss whether this prediction is consistent with what you might observe when measuring the temperature of an actual cup of water.         Modeling Accumulation in a Mixing Tank   A tank initially contains liters of water in which kilograms of salt are dissolved.  A saltwater solution containing kilograms of salt per liter enters the tank at a rate of liters per minute.  The solution in the tank is continuously and uniformly mixed and leaves the tank at a rate of liters per minute.                  Inflow: 4 L\/min   0.2 kg\/L       Outflow   4 L\/min     100 L   S(t) kg of salt  Uniformly mixed  Initially: 5 kg of salt            Let represent the amount of salt in the tank, measured in kilograms, after minutes.    Predict   Do you expect the amount of salt in the tank to increase or decrease initially? What do you expect to happen over a long period of time?     Construct   Complete the following table.    Quantity  Expression  Units    Volume of solution      Incoming salt concentration      Outgoing salt concentration      Rate of salt entering      Rate of salt leaving      Use these expressions to construct an initial value problem for .        Investigating the Mixing Model   Analyze   Determine the equilibrium solution and construct a phase line.  Interpret the equilibrium in terms of both the amount and concentration of salt in the tank.     Solve   Divide your group into two smaller groups.  One group should solve the initial value problem using separation of variables, while the other should use the Laplace transform.  Compare the resulting solutions and reconcile any differences.  Determine the amount of salt in the tank after twenty-five minutes.     Represent   Using your phase line, sketch the solutions corresponding to initial amounts of , , and kilograms of salt.                        Connect   Compare the mathematical structure of the temperature and mixing models.  Express both differential equations in the form   Explain how their shared mathematical structure accounts for similarities in the behavior of their solutions.         Comparing Population Models   A population of organisms initially consists of individuals. Two researchers propose different mathematical models for the population.  Researcher A assumes that the per capita growth rate is constant.  Researcher B assumes that the per capita growth rate decreases linearly with population size, becoming zero when the population reaches individuals.  Both researchers use per day as the intrinsic per capita growth rate.  Let represent the population after days.    Construct   Distribute the two models among your group members.  Construct a differential equation corresponding to each researcher's assumptions.  Explain the meaning of each factor in the resulting differential equations.     Compare   Determine the equilibrium solutions associated with each mathematical model and construct the corresponding phase lines.  Restrict your analysis to nonnegative population sizes.     Predict   Compare the rates of population growth predicted by the two models when the population is small and when the population is close to .  Explain how the different assumptions affect the qualitative behavior of the solutions.        Evaluating Population Models   The initial value problems associated with the two models have the solutions   Suppose that the researchers obtain the following population measurements.    Investigate   Distribute the computations among your group members and complete the following table. Round the predicted populations to the nearest whole number.    Time (days)  Observed  Model A  Model B    0  100  100  100    5  225      10  460      15  680      20  860         Represent   Sketch both population functions and plot the observed populations on the shared coordinate plane.                    Evaluate   Which model appears to describe the observed population more accurately? Support your conclusion with mathematical evidence.  Does the agreement between a model's predictions and the observations establish that the assumptions underlying the model are correct? Explain your reasoning.         Developing a Collective Understanding   Draw upon your group's work throughout the preceding investigations to develop responses to the following questions.    Recognize Mathematical Structure   Explain how substantially different physical situations can be represented by differential equations having the same mathematical structure.  Support your explanation using examples from the preceding investigations.     Interpret Mathematical Results   Explain how an equilibrium solution can provide meaningful information about a physical situation without requiring an explicit solution to the differential equation.  Identify a question from today's investigations for which an explicit solution was useful.     Distinguish Models from Reality   Identify one assumption made in each of the three investigations.  Choose one of these assumptions and explain how violating it might affect the corresponding model or its predictions.     Generalize   Develop a graphical representation of the mathematical modeling process.  Your representation should communicate the relationships among physical situations, assumptions, differential equations, solutions, interpretations, and observations.  Explain where and why it might become necessary to revise a mathematical model.      "
},
{
  "id": "worksheet-FO6-2-1",
  "level": "2",
  "url": "worksheet-FO6.html#worksheet-FO6-2-1",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   I can solve applied problems resulting from first-order differential equations.    "
},
{
  "id": "FO6-investigation-1",
  "level": "2",
  "url": "worksheet-FO6.html#FO6-investigation-1",
  "type": "Worksheet Exercise",
  "number": "2.6.1",
  "title": "Modeling Changes in Temperature.",
  "body": " Modeling Changes in Temperature   A cup of water initially has a temperature of C and is placed in a room maintained at a temperature of C.  Assume that the rate of change of the water's temperature is proportional to the difference between its temperature and the temperature of its surroundings, with the change directed toward the surrounding temperature.  Let represent the temperature of the water, measured in degrees Celsius, after minutes.    Predict   Describe how you expect the temperature of the water to change over time.  Do you expect the temperature to decrease at a constant rate? Explain your reasoning.     Construct   Introduce a positive proportionality constant and construct an initial value problem representing the situation.  Explain the meaning of each term in your differential equation and determine the units of .     Analyze   Determine the equilibrium solution of your differential equation.  Construct a phase line and explain how it supports or contradicts your group's initial predictions.     Solve   Solve the initial value problem using an appropriate technique. Express your solution in terms of the unknown parameter .    "
},
{
  "id": "FO6-investigation-1-continued",
  "level": "2",
  "url": "worksheet-FO6.html#FO6-investigation-1-continued",
  "type": "Worksheet Exercise",
  "number": "2.6.2",
  "title": "Interpreting the Temperature Model.",
  "body": " Interpreting the Temperature Model   After ten minutes, the temperature of the water is measured to be C.    Determine   Use the additional temperature measurement to determine the proportionality constant .  Explain the different roles played by the initial temperature and the additional temperature measurement.     Apply   Determine when the temperature of the water will reach C.     Represent   Sketch the temperature function on the coordinate plane below. Include the equilibrium temperature in your representation.         (0,90)    (10,55)               Evaluate   According to the mathematical model, will the water ever reach exactly the temperature of the room in a finite amount of time?  Discuss whether this prediction is consistent with what you might observe when measuring the temperature of an actual cup of water.    "
},
{
  "id": "FO6-investigation-2",
  "level": "2",
  "url": "worksheet-FO6.html#FO6-investigation-2",
  "type": "Worksheet Exercise",
  "number": "2.6.3",
  "title": "Modeling Accumulation in a Mixing Tank.",
  "body": " Modeling Accumulation in a Mixing Tank   A tank initially contains liters of water in which kilograms of salt are dissolved.  A saltwater solution containing kilograms of salt per liter enters the tank at a rate of liters per minute.  The solution in the tank is continuously and uniformly mixed and leaves the tank at a rate of liters per minute.                  Inflow: 4 L\/min   0.2 kg\/L       Outflow   4 L\/min     100 L   S(t) kg of salt  Uniformly mixed  Initially: 5 kg of salt            Let represent the amount of salt in the tank, measured in kilograms, after minutes.    Predict   Do you expect the amount of salt in the tank to increase or decrease initially? What do you expect to happen over a long period of time?     Construct   Complete the following table.    Quantity  Expression  Units    Volume of solution      Incoming salt concentration      Outgoing salt concentration      Rate of salt entering      Rate of salt leaving      Use these expressions to construct an initial value problem for .    "
},
{
  "id": "FO6-investigation-2-continued",
  "level": "2",
  "url": "worksheet-FO6.html#FO6-investigation-2-continued",
  "type": "Worksheet Exercise",
  "number": "2.6.4",
  "title": "Investigating the Mixing Model.",
  "body": " Investigating the Mixing Model   Analyze   Determine the equilibrium solution and construct a phase line.  Interpret the equilibrium in terms of both the amount and concentration of salt in the tank.     Solve   Divide your group into two smaller groups.  One group should solve the initial value problem using separation of variables, while the other should use the Laplace transform.  Compare the resulting solutions and reconcile any differences.  Determine the amount of salt in the tank after twenty-five minutes.     Represent   Using your phase line, sketch the solutions corresponding to initial amounts of , , and kilograms of salt.                        Connect   Compare the mathematical structure of the temperature and mixing models.  Express both differential equations in the form   Explain how their shared mathematical structure accounts for similarities in the behavior of their solutions.    "
},
{
  "id": "FO6-investigation-3",
  "level": "2",
  "url": "worksheet-FO6.html#FO6-investigation-3",
  "type": "Worksheet Exercise",
  "number": "2.6.5",
  "title": "Comparing Population Models.",
  "body": " Comparing Population Models   A population of organisms initially consists of individuals. Two researchers propose different mathematical models for the population.  Researcher A assumes that the per capita growth rate is constant.  Researcher B assumes that the per capita growth rate decreases linearly with population size, becoming zero when the population reaches individuals.  Both researchers use per day as the intrinsic per capita growth rate.  Let represent the population after days.    Construct   Distribute the two models among your group members.  Construct a differential equation corresponding to each researcher's assumptions.  Explain the meaning of each factor in the resulting differential equations.     Compare   Determine the equilibrium solutions associated with each mathematical model and construct the corresponding phase lines.  Restrict your analysis to nonnegative population sizes.     Predict   Compare the rates of population growth predicted by the two models when the population is small and when the population is close to .  Explain how the different assumptions affect the qualitative behavior of the solutions.    "
},
{
  "id": "FO6-investigation-3-continued",
  "level": "2",
  "url": "worksheet-FO6.html#FO6-investigation-3-continued",
  "type": "Worksheet Exercise",
  "number": "2.6.6",
  "title": "Evaluating Population Models.",
  "body": " Evaluating Population Models   The initial value problems associated with the two models have the solutions   Suppose that the researchers obtain the following population measurements.    Investigate   Distribute the computations among your group members and complete the following table. Round the predicted populations to the nearest whole number.    Time (days)  Observed  Model A  Model B    0  100  100  100    5  225      10  460      15  680      20  860         Represent   Sketch both population functions and plot the observed populations on the shared coordinate plane.                    Evaluate   Which model appears to describe the observed population more accurately? Support your conclusion with mathematical evidence.  Does the agreement between a model's predictions and the observations establish that the assumptions underlying the model are correct? Explain your reasoning.    "
},
{
  "id": "FO6-synthesis",
  "level": "2",
  "url": "worksheet-FO6.html#FO6-synthesis",
  "type": "Worksheet Exercise",
  "number": "2.6.7",
  "title": "Developing a Collective Understanding.",
  "body": " Developing a Collective Understanding   Draw upon your group's work throughout the preceding investigations to develop responses to the following questions.    Recognize Mathematical Structure   Explain how substantially different physical situations can be represented by differential equations having the same mathematical structure.  Support your explanation using examples from the preceding investigations.     Interpret Mathematical Results   Explain how an equilibrium solution can provide meaningful information about a physical situation without requiring an explicit solution to the differential equation.  Identify a question from today's investigations for which an explicit solution was useful.     Distinguish Models from Reality   Identify one assumption made in each of the three investigations.  Choose one of these assumptions and explain how violating it might affect the corresponding model or its predictions.     Generalize   Develop a graphical representation of the mathematical modeling process.  Your representation should communicate the relationships among physical situations, assumptions, differential equations, solutions, interpretations, and observations.  Explain where and why it might become necessary to revise a mathematical model.    "
},
{
  "id": "so1",
  "level": "1",
  "url": "so1.html",
  "type": "Section",
  "number": "3.1",
  "title": "SO1: Linear Homogeneous Differential Equations",
  "body": " SO1: Linear Homogeneous Differential Equations     I can solve linear, homogenous differential equations of any order.      For this module, we will consider homogeneous (see ), linear (see ), constant coefficient differential equations.    Solving Second Order Linear Homogeneous Constant Coefficient ODEs    Consider a differential equation of the form where are constants with . We want a solution which stays relatively stable under differentiation; a natural choice is , since , , and more generally .  Substituting this in to the equation gives Since , the equation only holds if . We can solve this via the quadratic equation:  is called the characteristic equation for the differential equation.  Because there are three possibilities for roots of the characteristic equation (2 real roots, 1 repeated real root, 2 complex roots), we have three corresponding possibilities for the roots of a second-order, linear, homogeneous, constant coefficient differential equation:    : 2 real roots     : 1 repeated root     : 2 complex roots         Two Real Roots    The equation has characteristic equation , which has roots . This means that, based on the guess , we have solutions of and . By the principle of superposition (see ), the solution for the differential equation is       One Repeated Root    The equation has a repeated root of . This means that we have a solution of ; the second solution will take the form .     In general, if a root has multiplicity , its corresponding solution will take the form      Two Complex Roots   Euler's Formula         If the characteristic equation for an ODE has roots , where , then the solution is given by      The equation has roots , so the solution is given by      "
},
{
  "id": "so1-2",
  "level": "2",
  "url": "so1.html#so1-2",
  "type": "Objectives",
  "number": "3.1",
  "title": "",
  "body": "   I can solve linear, homogenous differential equations of any order.    "
},
{
  "id": "sec-linear-homo-const-coeff-so-2",
  "level": "2",
  "url": "so1.html#sec-linear-homo-const-coeff-so-2",
  "type": "Example",
  "number": "3.1.1",
  "title": "",
  "body": "  Consider a differential equation of the form where are constants with . We want a solution which stays relatively stable under differentiation; a natural choice is , since , , and more generally .  Substituting this in to the equation gives Since , the equation only holds if . We can solve this via the quadratic equation:  is called the characteristic equation for the differential equation.  Because there are three possibilities for roots of the characteristic equation (2 real roots, 1 repeated real root, 2 complex roots), we have three corresponding possibilities for the roots of a second-order, linear, homogeneous, constant coefficient differential equation:    : 2 real roots     : 1 repeated root     : 2 complex roots      "
},
{
  "id": "sec-linear-homo-const-coeff-so-realroots-2",
  "level": "2",
  "url": "so1.html#sec-linear-homo-const-coeff-so-realroots-2",
  "type": "Example",
  "number": "3.1.2",
  "title": "",
  "body": "  The equation has characteristic equation , which has roots . This means that, based on the guess , we have solutions of and . By the principle of superposition (see ), the solution for the differential equation is    "
},
{
  "id": "sec-linear-homo-const-coeff-so-repeatedroots-2",
  "level": "2",
  "url": "so1.html#sec-linear-homo-const-coeff-so-repeatedroots-2",
  "type": "Example",
  "number": "3.1.3",
  "title": "",
  "body": "  The equation has a repeated root of . This means that we have a solution of ; the second solution will take the form .   "
},
{
  "id": "thm-eulers-formula",
  "level": "2",
  "url": "so1.html#thm-eulers-formula",
  "type": "Theorem",
  "number": "3.1.4",
  "title": "Euler’s Formula.",
  "body": " Euler's Formula       "
},
{
  "id": "sec-linear-homo-const-coeff-so-complexroots-4",
  "level": "2",
  "url": "so1.html#sec-linear-homo-const-coeff-so-complexroots-4",
  "type": "Example",
  "number": "3.1.5",
  "title": "",
  "body": "  The equation has roots , so the solution is given by    "
},
{
  "id": "so2",
  "level": "1",
  "url": "so2.html",
  "type": "Section",
  "number": "3.2",
  "title": "SO2: Linear Non-Homogeneous Differential Equations",
  "body": " SO2: Linear Non-Homogeneous Differential Equations     I can solve linear, non-homogeneous differential equations of any order.      Solving Second Order Linear Nonhomogeneous Constant Coefficient ODEs   Solving nonhomogeneous equations is very similar to solving homogeneous equations; we add an extra step to the original solution process.    Forcing Term  forcing tem   In the differential equation  is referred to as the forcing term .      To solve the differential equation , we begin by solving the associated homogeneous equation.  Since the associated homogeneous equation is given by , its characteristic equation is given by , which results in the homogeneous solution . For the non-homogeneous solution, the particular solution , we will use the method of undetermined coefficients.  Since our forcing term is given by , our guess is that the particular solution, , is given by It's possible that , but we need to assume that lower-order terms arise and they must be accounted for in the guess.  Now that we have our guess, , we plug it into the differention equation to determine the values of and which satisfy the equation. and so that In order to have equality, it must be the case that so that and . This means that our particular solution is given by   Now, from the principle of superposition ( ), the solution to the nonhomogeneous equation is given by so that       Solving equations whose forcing terms are similar to homogeneous solutions requires a little more extra care. Consider the equation The complementary solution, , is given by the latter term of which is similar to our forcing function. To account for this difference, we'll suppose that the guess for our particular solution is in a similar way to how we modify solutions when repeated roots of the characteristic equation occur.  Now, so that plugging into the ODE gives After reducing, we have the system so that and      "
},
{
  "id": "so2-2",
  "level": "2",
  "url": "so2.html#so2-2",
  "type": "Objectives",
  "number": "3.2",
  "title": "",
  "body": "   I can solve linear, non-homogeneous differential equations of any order.    "
},
{
  "id": "sec-linear-nonhomo-const-coeff-so-2",
  "level": "2",
  "url": "so2.html#sec-linear-nonhomo-const-coeff-so-2",
  "type": "Remark",
  "number": "3.2.1",
  "title": "",
  "body": " Solving nonhomogeneous equations is very similar to solving homogeneous equations; we add an extra step to the original solution process.  "
},
{
  "id": "def-forcing-term",
  "level": "2",
  "url": "so2.html#def-forcing-term",
  "type": "Definition",
  "number": "3.2.2",
  "title": "Forcing Term.",
  "body": " Forcing Term  forcing tem   In the differential equation  is referred to as the forcing term .   "
},
{
  "id": "sec-linear-nonhomo-const-coeff-so-4",
  "level": "2",
  "url": "so2.html#sec-linear-nonhomo-const-coeff-so-4",
  "type": "Example",
  "number": "3.2.3",
  "title": "",
  "body": "  To solve the differential equation , we begin by solving the associated homogeneous equation.  Since the associated homogeneous equation is given by , its characteristic equation is given by , which results in the homogeneous solution . For the non-homogeneous solution, the particular solution , we will use the method of undetermined coefficients.  Since our forcing term is given by , our guess is that the particular solution, , is given by It's possible that , but we need to assume that lower-order terms arise and they must be accounted for in the guess.  Now that we have our guess, , we plug it into the differention equation to determine the values of and which satisfy the equation. and so that In order to have equality, it must be the case that so that and . This means that our particular solution is given by   Now, from the principle of superposition ( ), the solution to the nonhomogeneous equation is given by so that    "
},
{
  "id": "sec-linear-nonhomo-const-coeff-so-5",
  "level": "2",
  "url": "so2.html#sec-linear-nonhomo-const-coeff-so-5",
  "type": "Example",
  "number": "3.2.4",
  "title": "",
  "body": "  Solving equations whose forcing terms are similar to homogeneous solutions requires a little more extra care. Consider the equation The complementary solution, , is given by the latter term of which is similar to our forcing function. To account for this difference, we'll suppose that the guess for our particular solution is in a similar way to how we modify solutions when repeated roots of the characteristic equation occur.  Now, so that plugging into the ODE gives After reducing, we have the system so that and    "
},
{
  "id": "so3",
  "level": "1",
  "url": "so3.html",
  "type": "Section",
  "number": "3.3",
  "title": "SO3: The Laplace Transform (Second-Order Equations)",
  "body": " SO3: The Laplace Transform (Second-Order Equations)     I can use the Laplace transform to solve second-order, linear differential equations.      The Laplace Transform for Second-Order Derivatives   Laplace Transform of a Second Derivative  Using the techniques developed in , it can be shown that, given a function ,      We'll use the Laplace transform to solve the equation with and .  Transform each component:  and so that we have and   Decomposing and working the algebra gives which, after comparing to , gives the solution      "
},
{
  "id": "so3-2",
  "level": "2",
  "url": "so3.html#so3-2",
  "type": "Objectives",
  "number": "3.3",
  "title": "",
  "body": "   I can use the Laplace transform to solve second-order, linear differential equations.    "
},
{
  "id": "sec-laplace-second-order-deriv-3",
  "level": "2",
  "url": "so3.html#sec-laplace-second-order-deriv-3",
  "type": "Example",
  "number": "3.3.1",
  "title": "",
  "body": "  We'll use the Laplace transform to solve the equation with and .  Transform each component:  and so that we have and   Decomposing and working the algebra gives which, after comparing to , gives the solution    "
},
{
  "id": "so4",
  "level": "1",
  "url": "so4.html",
  "type": "Section",
  "number": "3.4",
  "title": "SO4: The Laplace Transform (Unit Step and Impulse Functions)",
  "body": " SO4: The Laplace Transform (Unit Step and Impulse Functions)     I can use the Laplace transform to solve differential equations involving unit step or impulse functions.      Unit Step\/Heaviside Functions   Unit Step Function  unit step function  Heaviside function   The unit step function , also called the Heaviside function , is the piecewise function This can be generalized as   Other notations for are or .      f(x) = 1  g(x) = 0       p0 = 1  p1 = f(1)   t    y    a           The graph of a general Heaviside function,      The Heaviside function can be thought of as turning an object on at the input .     We can write functions in terms of the Heaviside function. Consider the function The graph of the function is given below.      f(x) = x  g(x) = 0       p0 = 1  p1 = f(1)   t    y    a           The graph of   The first part of the function behaves like , but we must contend with the second part of the definition. Since , we can write       Suppose a capacitor takes two seconds to charge, discharges immediately, and does not charge again. Graphically, we have the image below.      f(x) = x        t    y    2           The graph of a charging and discharging capacitor   Let be the function describing the charge of the capacitor at time . Since we want to be equal to on , we have We can start by writing , whose graph is given below:      f(x) = x        t    y    2           The graph of   Now, we can write in terms of the Heaviside function: .      Write the graph of below in terms of the unit step function.      f(x) = x        t    y    2           The graph of       Solving Equations with Discontinuous Forcing    One of the advantages of the Laplace transform is that it allows us to more easily solve differential equations whose forcing terms are discontinuous  The Laplace transform of the Heaviside function itself is not particularly difficult; since We have So .  A similar computation shows that for a function like , we get where is the Laplace transform of . Note : the definition of this transform requires that we use rather than simply .     Laplace Transforms Involving Unit Step Functions  The above example gives rise to two new transform rules:        Consider the differential equation where and , . Transforming gives so that   For decomposition, we want to treat the fraction as so that we get From the equations above, we get which can be rewritten in piecewise form as   We can interpret this solution as saying that until , the system is switched off , but at , the system is switched on and begins oscillating.      Impulse\/Delta Functions   Impulse\/Delta Functions  impulse function  delta function   The impulse function , also known as the Dirac delta , is a function which describes a force applied at a specific moment in time. has two key properties and      An impulse function isn't really a function at all; technically, it is a generalized function , objects which are far beyond the scope of this course. It suffices to say that is an object which models a momentary force applied to the system modeled by the differential equation.    Laplace Transforms Involving Unit Impulse  There are two transforms associated with the Dirac delta:      Solving Equations with Impulse-like Forcing    Consider the equation with and . Transforming the equation gives which yields   Rewrite as Transforming back to the time domain gives   The physical interpretation is that the system behaves like for 1 time unit (say, seconds) until the force is applied. After the force is applied, the system never quite recovers, as it behaves like from that point on.     "
},
{
  "id": "so4-2",
  "level": "2",
  "url": "so4.html#so4-2",
  "type": "Objectives",
  "number": "3.4",
  "title": "",
  "body": "   I can use the Laplace transform to solve differential equations involving unit step or impulse functions.    "
},
{
  "id": "def-unit-step-function",
  "level": "2",
  "url": "so4.html#def-unit-step-function",
  "type": "Definition",
  "number": "3.4.1",
  "title": "Unit Step Function.",
  "body": " Unit Step Function  unit step function  Heaviside function   The unit step function , also called the Heaviside function , is the piecewise function This can be generalized as   Other notations for are or .      f(x) = 1  g(x) = 0       p0 = 1  p1 = f(1)   t    y    a           The graph of a general Heaviside function,    "
},
{
  "id": "sec-laplace-unit-functions-3",
  "level": "2",
  "url": "so4.html#sec-laplace-unit-functions-3",
  "type": "Note",
  "number": "3.4.3",
  "title": "",
  "body": " The Heaviside function can be thought of as turning an object on at the input .  "
},
{
  "id": "sec-laplace-unit-functions-4",
  "level": "2",
  "url": "so4.html#sec-laplace-unit-functions-4",
  "type": "Example",
  "number": "3.4.4",
  "title": "",
  "body": "  We can write functions in terms of the Heaviside function. Consider the function The graph of the function is given below.      f(x) = x  g(x) = 0       p0 = 1  p1 = f(1)   t    y    a           The graph of   The first part of the function behaves like , but we must contend with the second part of the definition. Since , we can write    "
},
{
  "id": "sec-laplace-unit-functions-5",
  "level": "2",
  "url": "so4.html#sec-laplace-unit-functions-5",
  "type": "Example",
  "number": "3.4.6",
  "title": "",
  "body": "  Suppose a capacitor takes two seconds to charge, discharges immediately, and does not charge again. Graphically, we have the image below.      f(x) = x        t    y    2           The graph of a charging and discharging capacitor   Let be the function describing the charge of the capacitor at time . Since we want to be equal to on , we have We can start by writing , whose graph is given below:      f(x) = x        t    y    2           The graph of   Now, we can write in terms of the Heaviside function: .   "
},
{
  "id": "sec-laplace-unit-functions-6",
  "level": "2",
  "url": "so4.html#sec-laplace-unit-functions-6",
  "type": "Checkpoint",
  "number": "3.4.9",
  "title": "",
  "body": "  Write the graph of below in terms of the unit step function.      f(x) = x        t    y    2           The graph of    "
},
{
  "id": "sec-laplace-discontinuous-forcing-2",
  "level": "2",
  "url": "so4.html#sec-laplace-discontinuous-forcing-2",
  "type": "Example",
  "number": "3.4.11",
  "title": "",
  "body": "  One of the advantages of the Laplace transform is that it allows us to more easily solve differential equations whose forcing terms are discontinuous  The Laplace transform of the Heaviside function itself is not particularly difficult; since We have So .  A similar computation shows that for a function like , we get where is the Laplace transform of . Note : the definition of this transform requires that we use rather than simply .   "
},
{
  "id": "sec-laplace-discontinuous-forcing-4",
  "level": "2",
  "url": "so4.html#sec-laplace-discontinuous-forcing-4",
  "type": "Example",
  "number": "3.4.12",
  "title": "",
  "body": "  Consider the differential equation where and , . Transforming gives so that   For decomposition, we want to treat the fraction as so that we get From the equations above, we get which can be rewritten in piecewise form as   We can interpret this solution as saying that until , the system is switched off , but at , the system is switched on and begins oscillating.   "
},
{
  "id": "def-impulse-function",
  "level": "2",
  "url": "so4.html#def-impulse-function",
  "type": "Definition",
  "number": "3.4.13",
  "title": "Impulse\/Delta Functions.",
  "body": " Impulse\/Delta Functions  impulse function  delta function   The impulse function , also known as the Dirac delta , is a function which describes a force applied at a specific moment in time. has two key properties and    "
},
{
  "id": "sec-laplace-impulse-functions-3",
  "level": "2",
  "url": "so4.html#sec-laplace-impulse-functions-3",
  "type": "Remark",
  "number": "3.4.14",
  "title": "",
  "body": " An impulse function isn't really a function at all; technically, it is a generalized function , objects which are far beyond the scope of this course. It suffices to say that is an object which models a momentary force applied to the system modeled by the differential equation.  "
},
{
  "id": "sec-laplace-impulse-forcing-2",
  "level": "2",
  "url": "so4.html#sec-laplace-impulse-forcing-2",
  "type": "Example",
  "number": "3.4.15",
  "title": "",
  "body": "  Consider the equation with and . Transforming the equation gives which yields   Rewrite as Transforming back to the time domain gives   The physical interpretation is that the system behaves like for 1 time unit (say, seconds) until the force is applied. After the force is applied, the system never quite recovers, as it behaves like from that point on.   "
},
{
  "id": "so5",
  "level": "1",
  "url": "so5.html",
  "type": "Section",
  "number": "3.5",
  "title": "SO5: The Laplace Transform (Convolutions)",
  "body": " SO5: The Laplace Transform (Convolutions)     I can use the Laplace transform to compute the convolution of two functions.      Convolutions   Convolution  convolution   Given two functions and , we define the convolution of and to be the integral for      A few words about the convolution:   The convolution of two functions (of ) is again a function of .    The convolution of two functions intuitively tells us how one function changes the shape of another.    The Laplace transform of a convolution is the product of Laplace transforms, which is an unusual (but helpful!) property to have.        The convolution of the functions and (for constant ) is given by       Find the convolution of and .      Convolutions & The Laplace Transform   Laplace Transform of a Convolution  For piecewise continuous functions and ,   This directly implies another characterization of the convolution, namely that      We can compute by using the above statement.   and , so After partial fraction decomposition, we get so that which is given by      "
},
{
  "id": "so5-2",
  "level": "2",
  "url": "so5.html#so5-2",
  "type": "Objectives",
  "number": "3.5",
  "title": "",
  "body": "   I can use the Laplace transform to compute the convolution of two functions.    "
},
{
  "id": "def-convolution",
  "level": "2",
  "url": "so5.html#def-convolution",
  "type": "Definition",
  "number": "3.5.1",
  "title": "Convolution.",
  "body": " Convolution  convolution   Given two functions and , we define the convolution of and to be the integral for    "
},
{
  "id": "sec-convolution-3",
  "level": "2",
  "url": "so5.html#sec-convolution-3",
  "type": "Remark",
  "number": "3.5.2",
  "title": "",
  "body": " A few words about the convolution:   The convolution of two functions (of ) is again a function of .    The convolution of two functions intuitively tells us how one function changes the shape of another.    The Laplace transform of a convolution is the product of Laplace transforms, which is an unusual (but helpful!) property to have.     "
},
{
  "id": "sec-convolution-4",
  "level": "2",
  "url": "so5.html#sec-convolution-4",
  "type": "Example",
  "number": "3.5.3",
  "title": "",
  "body": "  The convolution of the functions and (for constant ) is given by    "
},
{
  "id": "sec-convolution-5",
  "level": "2",
  "url": "so5.html#sec-convolution-5",
  "type": "Checkpoint",
  "number": "3.5.4",
  "title": "",
  "body": "  Find the convolution of and .   "
},
{
  "id": "sec-convolution-laplace-3",
  "level": "2",
  "url": "so5.html#sec-convolution-laplace-3",
  "type": "Example",
  "number": "3.5.5",
  "title": "",
  "body": "  We can compute by using the above statement.   and , so After partial fraction decomposition, we get so that which is given by    "
},
{
  "id": "so6",
  "level": "1",
  "url": "so6.html",
  "type": "Section",
  "number": "3.6",
  "title": "SO6: Applications of Second-Order Differential Equations",
  "body": " SO6: Applications of Second-Order Differential Equations     I can solve applied problems resulting from second-order differential equations.      Harmonic Motion    In this example, we will develop the equation for free damped motion in a mass-spring-damper system.  Suppose that we have a mass attached to a spring (with sprint constant ) which moves in a straight line. Further suppose that the mass is connected to some sort of shock absorber, called a damper, which has coefficient .  Newton's second law of motion tells us that If we consider a position function , then we can recast Newton's second law as In the spring system, we also must consider Hooke's law: Since the spring force opposes the direction of motion, we have If we further assume that the damping constant is nonzero, and that damping is proportional to velocity, we have that or   The equation can be rewritten as where and .  The equation represents free motion because we assume no forcing term; forced harmonic motion occurs when we have a forcing term on the right hand side (generally in terms of cosine).     Overdamped\/Critically Damped\/Underdamped Systems  overdamped system  critically damped system  underdamped system   Consider a mass-spring-damper system with mass , damping coefficient , and spring constant , modeled by the equation with and .  The system is said to be overdamped if , critically damped if , and underdamped if .     To be overdamped means that the damping coefficient is large compared to the spring constant, which results           Circuits      "
},
{
  "id": "so6-2",
  "level": "2",
  "url": "so6.html#so6-2",
  "type": "Objectives",
  "number": "3.6",
  "title": "",
  "body": "   I can solve applied problems resulting from second-order differential equations.    "
},
{
  "id": "sec-second-order-apps-harmonic-2",
  "level": "2",
  "url": "so6.html#sec-second-order-apps-harmonic-2",
  "type": "Example",
  "number": "3.6.1",
  "title": "",
  "body": "  In this example, we will develop the equation for free damped motion in a mass-spring-damper system.  Suppose that we have a mass attached to a spring (with sprint constant ) which moves in a straight line. Further suppose that the mass is connected to some sort of shock absorber, called a damper, which has coefficient .  Newton's second law of motion tells us that If we consider a position function , then we can recast Newton's second law as In the spring system, we also must consider Hooke's law: Since the spring force opposes the direction of motion, we have If we further assume that the damping constant is nonzero, and that damping is proportional to velocity, we have that or   The equation can be rewritten as where and .  The equation represents free motion because we assume no forcing term; forced harmonic motion occurs when we have a forcing term on the right hand side (generally in terms of cosine).   "
},
{
  "id": "def-over-critical-under-damped",
  "level": "2",
  "url": "so6.html#def-over-critical-under-damped",
  "type": "Definition",
  "number": "3.6.2",
  "title": "Overdamped\/Critically Damped\/Underdamped Systems.",
  "body": " Overdamped\/Critically Damped\/Underdamped Systems  overdamped system  critically damped system  underdamped system   Consider a mass-spring-damper system with mass , damping coefficient , and spring constant , modeled by the equation with and .  The system is said to be overdamped if , critically damped if , and underdamped if .   "
},
{
  "id": "sec-second-order-apps-harmonic-4",
  "level": "2",
  "url": "so6.html#sec-second-order-apps-harmonic-4",
  "type": "Remark",
  "number": "3.6.3",
  "title": "",
  "body": " To be overdamped means that the damping coefficient is large compared to the spring constant, which results  "
},
{
  "id": "sec-second-order-apps-harmonic-5",
  "level": "2",
  "url": "so6.html#sec-second-order-apps-harmonic-5",
  "type": "Example",
  "number": "3.6.4",
  "title": "",
  "body": "     "
},
{
  "id": "worksheet-SO1",
  "level": "1",
  "url": "worksheet-SO1.html",
  "type": "Worksheet",
  "number": "4.1",
  "title": "SO1: Linear Homogeneous Differential Equations",
  "body": " SO1: Linear Homogeneous Differential Equations      I can solve linear, homogeneous differential equations of any order.     In our investigations of first-order differential equations, we developed techniques for determining solutions and analyzing their behavior.  We now investigate a class of differential equations for which relationships between algebraic equations and differential equations allow us to construct entire families of solutions.  Throughout these investigations, we will restrict our attention to linear homogeneous differential equations with constant coefficients.        Why Exponential Functions?   Consider the differential equation   Rather than attempting to solve the differential equation directly, we will investigate whether certain types of functions might be solutions.    Investigate   Distribute the following functions among your group members.   Determine which functions are solutions to the differential equation.  Compare your computations. What similarities do you observe?     Generalize   Suppose that , where is an unknown constant.  Substitute this function into the differential equation and determine a condition on that guarantees that the function is a solution.  Explain why the resulting condition is an algebraic equation rather than a differential equation.     Extend   Repeat your reasoning for the differential equation   Explain why exponential functions are particularly useful when investigating linear homogeneous differential equations with constant coefficients.     The algebraic equation obtained by substituting into a linear homogeneous differential equation with constant coefficients and canceling the nonzero exponential factor is called the characteristic equation .          From Individual Solutions to Solution Families   In Investigation 1, we determined that are solutions to .    Predict and Verify   Determine which of the following functions are also solutions.   What operations appear to preserve solutions to the differential equation?     Justify   Suppose that and are solutions to   Let where and are arbitrary constants.  Use the differentiation properties of to justify that must also be a solution.     Evaluate   A student claims that products of solutions must also be solutions. Evaluate this claim using evidence from your investigation.     The property that linear combinations of solutions to a linear homogeneous differential equation are also solutions is called the principle of superposition .       What Does a General Solution Provide?   Consider the following two families of solutions to .     Investigate   Distribute the following initial conditions among your group members.    Case      A      B      C      D      For your assigned initial conditions, determine whether each family contains a solution satisfying both conditions.     Compare   Record your group's collective results.    Case  Solution from Family A  Solution from Family B    A      B      C      D      Explain why Family B cannot accommodate all of the initial conditions.     Generalize   Explain why having two arbitrary constants does not necessarily guarantee that an expression represents the general solution to a second-order differential equation.     Two linearly independent solutions to a second-order linear homogeneous differential equation can be used to construct its general solution.  Two nonzero functions are linearly independent if neither is a constant multiple of the other.        Practice: Distinct Real Characteristic Roots   For each differential equation, determine the characteristic equation, its roots, and the general solution.  Begin by working independently. Then compare your reasoning with that of your group members.                         Apply Initial Conditions   Solve the initial value problem      Discuss   Which of the preceding differential equations admit nonzero constant solutions? Explain how this property is reflected in the characteristic equation.           What Happens When Characteristic Roots Repeat?   Consider the differential equation     Investigate   Determine the characteristic equation and its roots.  Explain why the procedure used in the preceding investigations does not immediately provide two linearly independent exponential solutions.     Test   Four students propose different functions that might provide an additional solution.   Distribute the functions among your group members. Determine whether your assigned function is a solution and whether it is linearly independent of .    Function  Solution?  Linearly independent?                           Construct   Use your group's results to construct the general solution to the differential equation.  Determine the particular solution satisfying         Why Does Multiplication by the Independent Variable Work?   Suppose that a second-order linear homogeneous differential equation has the characteristic equation   A corresponding differential equation is     Investigate   Rather than assuming that , suppose that where is an unknown function.  Determine expressions for and . Substitute these expressions into the differential equation and simplify.     Interpret   Solve the resulting differential equation for and use your result to construct a family of solutions for .  Explain how this investigation accounts for the appearance of the factor in the solution family associated with a repeated characteristic root.     Conjecture   Suppose that a third-order differential equation has the characteristic equation   Conjecture a general solution to the differential equation. Explain the reasoning supporting your conjecture.         Practice: Repeated Real Characteristic Roots   For each differential equation, determine the characteristic equation, its roots and their multiplicities, and the general solution.                      Compare the solution obtained using the characteristic equation with the solution obtained by direct integration.     Apply Initial Conditions   Solve the initial value problem      Compare   Consider the differential equations   Both admit as a solution. Explain why their general solutions nevertheless have different forms.           What Happens When Characteristic Roots Are Complex?   Consider the differential equation     Investigate   Determine the characteristic equation and its roots.  Write the exponential functions suggested by these characteristic roots. What difficulty arises if we are interested in real-valued solutions?     Connect   Euler's formula establishes the relationship   Use Euler's formula to express and in terms of trigonometric functions.  Identify the real-valued functions appearing in these representations.     Verify   Determine whether and are solutions to the original differential equation.  Explain why these two functions are linearly independent.     Construct   Construct the general real-valued solution to the differential equation.  Determine the particular solution satisfying         Interpreting Complex Characteristic Roots   Consider the following differential equations.     Compare   Distribute the differential equations among your group members. Determine the characteristic roots associated with each equation.  Identify similarities and differences among the roots.     Generalize   Suppose that a characteristic equation has roots   Use the relationship and Euler's formula to identify two real-valued functions associated with these characteristic roots.  Construct the corresponding general real-valued solution.     Represent   The following figure displays three functions associated with the differential equations above.     f(t)=cos(2*t)  g(t)=exp(-t)*cos(2*t)  h(t)=exp(t)*cos(2*t)        Graph 1        Graph 2        Graph 3          Match each graph to its corresponding differential equation.     Interpret   Explain how the real part of a complex characteristic root affects the behavior of the corresponding solutions.  What aspect of the behavior is determined by the imaginary part?         Practice: Complex Characteristic Roots   For each differential equation, determine the characteristic equation, its roots, and the general real-valued solution.                         Apply Initial Conditions   Solve the initial value problem      Interpret   Describe conditions on the characteristic roots that result in nonzero solutions exhibiting   Oscillation with decreasing amplitude.    Oscillation with increasing amplitude.    Oscillation with constant amplitude.     Justify your descriptions without graphing the solutions.           Beyond Second-Order Differential Equations   Generalize   Consider the differential equation where the coefficients are constants and .  Suppose that . Determine an expression for and use it to construct the characteristic equation.  Explain how the order of the differential equation is related to the degree of its characteristic polynomial.     Investigate   Distribute the following differential equations among your group members.   Determine the characteristic equation and its roots, including their multiplicities.  Use the patterns developed in the preceding investigations to construct a general solution.     Compare   Explain your solution process to the other members of your group.  How many independent solutions are needed in each case? How is this number related to the order of the differential equation?        Constructing Solutions from Characteristic Roots   Construct   Distribute the following characteristic polynomials among your group members.   For your assigned characteristic polynomial, determine the order of the corresponding differential equation and construct its general real-valued solution.  For Case C, extend the pattern developed for repeated real roots to the repeated complex roots.     Compare   Record your group's collective results.    Case  Order  Characteristic roots  Number of independent solutions    A       B       C       D          Evaluate   A student claims that the number of distinct characteristic roots determines the number of arbitrary constants appearing in the general solution.  Evaluate this claim using examples from your investigations. Revise the claim to produce a mathematically accurate statement.         Practice: Higher-Order Differential Equations   For each differential equation,   Determine the characteristic equation.    Determine its roots and their multiplicities.    Construct the general real-valued solution.    Check that the number of independent solutions agrees with the order of the differential equation.                                   Generalize   Suppose that a fifth-order linear homogeneous differential equation has a real characteristic root of multiplicity three and a pair of nonreal complex conjugate roots.  Describe the structure of its general real-valued solution.           Developing a General Solution Strategy   Draw upon your group's work throughout the preceding investigations to develop a general strategy for solving linear homogeneous differential equations with constant coefficients.    Synthesize   Complete the following table by identifying the independent solutions associated with each type of characteristic root.    Characteristic root  Associated independent solutions    Simple real root     Real root of multiplicity     Simple complex conjugate pair     Complex conjugate pair , each of multiplicity         Explain   Develop a representation that communicates the relationships among the following mathematical objects.   A differential equation.    Its characteristic polynomial.    Its characteristic roots.    Its independent solutions.    Its general solution.        Reflect   Explain why the characteristic equation alone is not the solution to a differential equation.  What additional mathematical reasoning allows us to move from characteristic roots to a general solution?           Additional Practice: Selecting a Solution Strategy   Determine the general real-valued solution to each differential equation.  For each equation, explain how the characteristic roots determine the form of the general solution.                                           Additional Practice: Initial Value Problems   Solve each initial value problem. Verify that your solution satisfies the given initial conditions.                         Compare   Although the general solutions have different forms, describe similarities in the process used to determine the arbitrary constants from the initial conditions.         Additional Practice: Evaluating Mathematical Reasoning   Evaluate   Three students propose the following general solutions to the differential equation   Their proposed solutions are   For each proposed solution, determine   Whether every member of the proposed family is a solution.    Whether the proposed family contains every solution to the differential equation.     Identify and explain any mathematical errors in the proposed solutions.     Reverse the Process   Construct a linear homogeneous differential equation with constant coefficients whose general solution is      Extend   Construct a linear homogeneous differential equation with constant coefficients whose general solution is   Explain how the structure of the solution determines the characteristic polynomial.         Additional Practice: Constructing Differential Equations   Construct   Construct a second-order linear homogeneous differential equation with constant coefficients whose nonzero solutions all approach zero as .  Determine its general solution and explain why it satisfies the specified condition.     Construct   Construct a third-order linear homogeneous differential equation with constant coefficients whose general solution contains both exponential and oscillatory components.  Determine its general solution.     Construct   Construct a fourth-order linear homogeneous differential equation with constant coefficients whose characteristic polynomial has exactly two distinct roots.  Determine its general real-valued solution.     Create and Exchange   Construct a linear homogeneous differential equation of order three or four with constant coefficients.  Determine its general solution, but provide only the differential equation to another member of your group.  Compare and discuss your solutions.      "
},
{
  "id": "worksheet-SO1-2-1",
  "level": "2",
  "url": "worksheet-SO1.html#worksheet-SO1-2-1",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   I can solve linear, homogeneous differential equations of any order.    "
},
{
  "id": "SO1-investigation-1",
  "level": "2",
  "url": "worksheet-SO1.html#SO1-investigation-1",
  "type": "Worksheet Exercise",
  "number": "4.1.1",
  "title": "Why Exponential Functions?",
  "body": " Why Exponential Functions?   Consider the differential equation   Rather than attempting to solve the differential equation directly, we will investigate whether certain types of functions might be solutions.    Investigate   Distribute the following functions among your group members.   Determine which functions are solutions to the differential equation.  Compare your computations. What similarities do you observe?     Generalize   Suppose that , where is an unknown constant.  Substitute this function into the differential equation and determine a condition on that guarantees that the function is a solution.  Explain why the resulting condition is an algebraic equation rather than a differential equation.     Extend   Repeat your reasoning for the differential equation   Explain why exponential functions are particularly useful when investigating linear homogeneous differential equations with constant coefficients.     The algebraic equation obtained by substituting into a linear homogeneous differential equation with constant coefficients and canceling the nonzero exponential factor is called the characteristic equation .   "
},
{
  "id": "SO1-investigation-2",
  "level": "2",
  "url": "worksheet-SO1.html#SO1-investigation-2",
  "type": "Worksheet Exercise",
  "number": "4.1.2",
  "title": "From Individual Solutions to Solution Families.",
  "body": " From Individual Solutions to Solution Families   In Investigation 1, we determined that are solutions to .    Predict and Verify   Determine which of the following functions are also solutions.   What operations appear to preserve solutions to the differential equation?     Justify   Suppose that and are solutions to   Let where and are arbitrary constants.  Use the differentiation properties of to justify that must also be a solution.     Evaluate   A student claims that products of solutions must also be solutions. Evaluate this claim using evidence from your investigation.     The property that linear combinations of solutions to a linear homogeneous differential equation are also solutions is called the principle of superposition .   "
},
{
  "id": "SO1-investigation-2-continued",
  "level": "2",
  "url": "worksheet-SO1.html#SO1-investigation-2-continued",
  "type": "Worksheet Exercise",
  "number": "4.1.3",
  "title": "What Does a General Solution Provide?",
  "body": " What Does a General Solution Provide?   Consider the following two families of solutions to .     Investigate   Distribute the following initial conditions among your group members.    Case      A      B      C      D      For your assigned initial conditions, determine whether each family contains a solution satisfying both conditions.     Compare   Record your group's collective results.    Case  Solution from Family A  Solution from Family B    A      B      C      D      Explain why Family B cannot accommodate all of the initial conditions.     Generalize   Explain why having two arbitrary constants does not necessarily guarantee that an expression represents the general solution to a second-order differential equation.     Two linearly independent solutions to a second-order linear homogeneous differential equation can be used to construct its general solution.  Two nonzero functions are linearly independent if neither is a constant multiple of the other.   "
},
{
  "id": "SO1-practice-distinct",
  "level": "2",
  "url": "worksheet-SO1.html#SO1-practice-distinct",
  "type": "Worksheet Exercise",
  "number": "4.1.4",
  "title": "Practice: Distinct Real Characteristic Roots.",
  "body": " Practice: Distinct Real Characteristic Roots   For each differential equation, determine the characteristic equation, its roots, and the general solution.  Begin by working independently. Then compare your reasoning with that of your group members.                         Apply Initial Conditions   Solve the initial value problem      Discuss   Which of the preceding differential equations admit nonzero constant solutions? Explain how this property is reflected in the characteristic equation.    "
},
{
  "id": "SO1-investigation-3",
  "level": "2",
  "url": "worksheet-SO1.html#SO1-investigation-3",
  "type": "Worksheet Exercise",
  "number": "4.1.5",
  "title": "What Happens When Characteristic Roots Repeat?",
  "body": " What Happens When Characteristic Roots Repeat?   Consider the differential equation     Investigate   Determine the characteristic equation and its roots.  Explain why the procedure used in the preceding investigations does not immediately provide two linearly independent exponential solutions.     Test   Four students propose different functions that might provide an additional solution.   Distribute the functions among your group members. Determine whether your assigned function is a solution and whether it is linearly independent of .    Function  Solution?  Linearly independent?                           Construct   Use your group's results to construct the general solution to the differential equation.  Determine the particular solution satisfying     "
},
{
  "id": "SO1-investigation-3-continued",
  "level": "2",
  "url": "worksheet-SO1.html#SO1-investigation-3-continued",
  "type": "Worksheet Exercise",
  "number": "4.1.6",
  "title": "Why Does Multiplication by the Independent Variable Work?",
  "body": " Why Does Multiplication by the Independent Variable Work?   Suppose that a second-order linear homogeneous differential equation has the characteristic equation   A corresponding differential equation is     Investigate   Rather than assuming that , suppose that where is an unknown function.  Determine expressions for and . Substitute these expressions into the differential equation and simplify.     Interpret   Solve the resulting differential equation for and use your result to construct a family of solutions for .  Explain how this investigation accounts for the appearance of the factor in the solution family associated with a repeated characteristic root.     Conjecture   Suppose that a third-order differential equation has the characteristic equation   Conjecture a general solution to the differential equation. Explain the reasoning supporting your conjecture.    "
},
{
  "id": "SO1-practice-repeated",
  "level": "2",
  "url": "worksheet-SO1.html#SO1-practice-repeated",
  "type": "Worksheet Exercise",
  "number": "4.1.7",
  "title": "Practice: Repeated Real Characteristic Roots.",
  "body": " Practice: Repeated Real Characteristic Roots   For each differential equation, determine the characteristic equation, its roots and their multiplicities, and the general solution.                      Compare the solution obtained using the characteristic equation with the solution obtained by direct integration.     Apply Initial Conditions   Solve the initial value problem      Compare   Consider the differential equations   Both admit as a solution. Explain why their general solutions nevertheless have different forms.    "
},
{
  "id": "SO1-investigation-4",
  "level": "2",
  "url": "worksheet-SO1.html#SO1-investigation-4",
  "type": "Worksheet Exercise",
  "number": "4.1.8",
  "title": "What Happens When Characteristic Roots Are Complex?",
  "body": " What Happens When Characteristic Roots Are Complex?   Consider the differential equation     Investigate   Determine the characteristic equation and its roots.  Write the exponential functions suggested by these characteristic roots. What difficulty arises if we are interested in real-valued solutions?     Connect   Euler's formula establishes the relationship   Use Euler's formula to express and in terms of trigonometric functions.  Identify the real-valued functions appearing in these representations.     Verify   Determine whether and are solutions to the original differential equation.  Explain why these two functions are linearly independent.     Construct   Construct the general real-valued solution to the differential equation.  Determine the particular solution satisfying     "
},
{
  "id": "SO1-investigation-4-continued",
  "level": "2",
  "url": "worksheet-SO1.html#SO1-investigation-4-continued",
  "type": "Worksheet Exercise",
  "number": "4.1.9",
  "title": "Interpreting Complex Characteristic Roots.",
  "body": " Interpreting Complex Characteristic Roots   Consider the following differential equations.     Compare   Distribute the differential equations among your group members. Determine the characteristic roots associated with each equation.  Identify similarities and differences among the roots.     Generalize   Suppose that a characteristic equation has roots   Use the relationship and Euler's formula to identify two real-valued functions associated with these characteristic roots.  Construct the corresponding general real-valued solution.     Represent   The following figure displays three functions associated with the differential equations above.     f(t)=cos(2*t)  g(t)=exp(-t)*cos(2*t)  h(t)=exp(t)*cos(2*t)        Graph 1        Graph 2        Graph 3          Match each graph to its corresponding differential equation.     Interpret   Explain how the real part of a complex characteristic root affects the behavior of the corresponding solutions.  What aspect of the behavior is determined by the imaginary part?    "
},
{
  "id": "SO1-practice-complex",
  "level": "2",
  "url": "worksheet-SO1.html#SO1-practice-complex",
  "type": "Worksheet Exercise",
  "number": "4.1.10",
  "title": "Practice: Complex Characteristic Roots.",
  "body": " Practice: Complex Characteristic Roots   For each differential equation, determine the characteristic equation, its roots, and the general real-valued solution.                         Apply Initial Conditions   Solve the initial value problem      Interpret   Describe conditions on the characteristic roots that result in nonzero solutions exhibiting   Oscillation with decreasing amplitude.    Oscillation with increasing amplitude.    Oscillation with constant amplitude.     Justify your descriptions without graphing the solutions.    "
},
{
  "id": "SO1-investigation-5",
  "level": "2",
  "url": "worksheet-SO1.html#SO1-investigation-5",
  "type": "Worksheet Exercise",
  "number": "4.1.11",
  "title": "Beyond Second-Order Differential Equations.",
  "body": " Beyond Second-Order Differential Equations   Generalize   Consider the differential equation where the coefficients are constants and .  Suppose that . Determine an expression for and use it to construct the characteristic equation.  Explain how the order of the differential equation is related to the degree of its characteristic polynomial.     Investigate   Distribute the following differential equations among your group members.   Determine the characteristic equation and its roots, including their multiplicities.  Use the patterns developed in the preceding investigations to construct a general solution.     Compare   Explain your solution process to the other members of your group.  How many independent solutions are needed in each case? How is this number related to the order of the differential equation?    "
},
{
  "id": "SO1-investigation-5-continued",
  "level": "2",
  "url": "worksheet-SO1.html#SO1-investigation-5-continued",
  "type": "Worksheet Exercise",
  "number": "4.1.12",
  "title": "Constructing Solutions from Characteristic Roots.",
  "body": " Constructing Solutions from Characteristic Roots   Construct   Distribute the following characteristic polynomials among your group members.   For your assigned characteristic polynomial, determine the order of the corresponding differential equation and construct its general real-valued solution.  For Case C, extend the pattern developed for repeated real roots to the repeated complex roots.     Compare   Record your group's collective results.    Case  Order  Characteristic roots  Number of independent solutions    A       B       C       D          Evaluate   A student claims that the number of distinct characteristic roots determines the number of arbitrary constants appearing in the general solution.  Evaluate this claim using examples from your investigations. Revise the claim to produce a mathematically accurate statement.    "
},
{
  "id": "SO1-practice-higher-order",
  "level": "2",
  "url": "worksheet-SO1.html#SO1-practice-higher-order",
  "type": "Worksheet Exercise",
  "number": "4.1.13",
  "title": "Practice: Higher-Order Differential Equations.",
  "body": " Practice: Higher-Order Differential Equations   For each differential equation,   Determine the characteristic equation.    Determine its roots and their multiplicities.    Construct the general real-valued solution.    Check that the number of independent solutions agrees with the order of the differential equation.                                   Generalize   Suppose that a fifth-order linear homogeneous differential equation has a real characteristic root of multiplicity three and a pair of nonreal complex conjugate roots.  Describe the structure of its general real-valued solution.    "
},
{
  "id": "SO1-synthesis",
  "level": "2",
  "url": "worksheet-SO1.html#SO1-synthesis",
  "type": "Worksheet Exercise",
  "number": "4.1.14",
  "title": "Developing a General Solution Strategy.",
  "body": " Developing a General Solution Strategy   Draw upon your group's work throughout the preceding investigations to develop a general strategy for solving linear homogeneous differential equations with constant coefficients.    Synthesize   Complete the following table by identifying the independent solutions associated with each type of characteristic root.    Characteristic root  Associated independent solutions    Simple real root     Real root of multiplicity     Simple complex conjugate pair     Complex conjugate pair , each of multiplicity         Explain   Develop a representation that communicates the relationships among the following mathematical objects.   A differential equation.    Its characteristic polynomial.    Its characteristic roots.    Its independent solutions.    Its general solution.        Reflect   Explain why the characteristic equation alone is not the solution to a differential equation.  What additional mathematical reasoning allows us to move from characteristic roots to a general solution?    "
},
{
  "id": "SO1-practice-mixed",
  "level": "2",
  "url": "worksheet-SO1.html#SO1-practice-mixed",
  "type": "Worksheet Exercise",
  "number": "4.1.15",
  "title": "Additional Practice: Selecting a Solution Strategy.",
  "body": " Additional Practice: Selecting a Solution Strategy   Determine the general real-valued solution to each differential equation.  For each equation, explain how the characteristic roots determine the form of the general solution.                                      "
},
{
  "id": "SO1-practice-ivp",
  "level": "2",
  "url": "worksheet-SO1.html#SO1-practice-ivp",
  "type": "Worksheet Exercise",
  "number": "4.1.16",
  "title": "Additional Practice: Initial Value Problems.",
  "body": " Additional Practice: Initial Value Problems   Solve each initial value problem. Verify that your solution satisfies the given initial conditions.                         Compare   Although the general solutions have different forms, describe similarities in the process used to determine the arbitrary constants from the initial conditions.    "
},
{
  "id": "SO1-practice-error-analysis",
  "level": "2",
  "url": "worksheet-SO1.html#SO1-practice-error-analysis",
  "type": "Worksheet Exercise",
  "number": "4.1.17",
  "title": "Additional Practice: Evaluating Mathematical Reasoning.",
  "body": " Additional Practice: Evaluating Mathematical Reasoning   Evaluate   Three students propose the following general solutions to the differential equation   Their proposed solutions are   For each proposed solution, determine   Whether every member of the proposed family is a solution.    Whether the proposed family contains every solution to the differential equation.     Identify and explain any mathematical errors in the proposed solutions.     Reverse the Process   Construct a linear homogeneous differential equation with constant coefficients whose general solution is      Extend   Construct a linear homogeneous differential equation with constant coefficients whose general solution is   Explain how the structure of the solution determines the characteristic polynomial.    "
},
{
  "id": "SO1-practice-construction",
  "level": "2",
  "url": "worksheet-SO1.html#SO1-practice-construction",
  "type": "Worksheet Exercise",
  "number": "4.1.18",
  "title": "Additional Practice: Constructing Differential Equations.",
  "body": " Additional Practice: Constructing Differential Equations   Construct   Construct a second-order linear homogeneous differential equation with constant coefficients whose nonzero solutions all approach zero as .  Determine its general solution and explain why it satisfies the specified condition.     Construct   Construct a third-order linear homogeneous differential equation with constant coefficients whose general solution contains both exponential and oscillatory components.  Determine its general solution.     Construct   Construct a fourth-order linear homogeneous differential equation with constant coefficients whose characteristic polynomial has exactly two distinct roots.  Determine its general real-valued solution.     Create and Exchange   Construct a linear homogeneous differential equation of order three or four with constant coefficients.  Determine its general solution, but provide only the differential equation to another member of your group.  Compare and discuss your solutions.    "
},
{
  "id": "worksheet-SO2",
  "level": "1",
  "url": "worksheet-SO2.html",
  "type": "Worksheet",
  "number": "4.2",
  "title": "SO2: Linear Nonhomogeneous Differential Equations",
  "body": " SO2: Linear Nonhomogeneous Differential Equations      I can solve linear, nonhomogeneous differential equations of any order.     In SO1, we investigated how the characteristic roots of a linear homogeneous differential equation determine the structure of its general solution.  We now investigate how the presence of a nonzero forcing term affects the structure of the solution family.  Throughout these investigations, we will restrict our attention to linear differential equations with constant coefficients.        From Homogeneous to Nonhomogeneous Equations   Consider the following two differential equations.   These differential equations differ only in the expression appearing on the right-hand side.    Recall   Determine the general solution to Equation A using the techniques developed in SO1.  Explain why this family of functions is not a family of solutions to Equation B.     Investigate   Determine whether each of the following functions is a solution to Equation B.   Distribute the computations among your group members and compare your results.     Conjecture   Use your group's results to conjecture a general solution to Equation B.  Describe the relationship between your proposed general solution and the general solution to Equation A.     Compare   Choose two different solutions to Equation B and subtract one from the other.  What relationship does the resulting function have with Equation A?        Justifying the Structure of the General Solution   Consider a linear nonhomogeneous differential equation of the form   Suppose that is a solution to the corresponding homogeneous differential equation and that is a solution to the nonhomogeneous differential equation.    Justify   Let   Substitute this expression into the nonhomogeneous differential equation and use the properties of and to justify that is a solution.     Establish Completeness   Suppose that is any solution to the nonhomogeneous differential equation.  Show that is a solution to the corresponding homogeneous differential equation.  Explain why this establishes that every solution to the nonhomogeneous differential equation can be written in the form .     The general solution to a linear nonhomogeneous differential equation can be expressed as where    is the general solution to the corresponding homogeneous differential equation, called the complementary solution .     is any single solution to the nonhomogeneous differential equation, called a particular solution .             Constructing a Particular Solution   Consider the differential equation   We already have a technique for determining the complementary solution. Our attention now turns to determining a particular solution.    Predict   Three students propose the following forms for a particular solution.   Before performing any computations, discuss which proposed form is most likely to produce a particular solution.     Investigate   Distribute the proposed forms among your group members.  Substitute your assigned form into the differential equation and determine whether values of the unknown constants can be found so that the resulting equation holds for every value of .  Compare your results.     Construct   Determine the complementary solution and combine it with your particular solution to construct the general solution.     Generalize   Suppose that the forcing term were instead   Propose an appropriate form for a particular solution without determining its coefficients.  Explain why your proposed form includes more than just a quadratic term.     The process of proposing a functional form for a particular solution and determining its unknown coefficients by substitution is called the method of undetermined coefficients .       Investigating Exponential Forcing   Consider the differential equation     Predict   Recall the differentiation properties of exponential functions investigated in SO1.  Use these properties to propose a functional form for a particular solution.     Determine   Substitute your proposed particular solution into the differential equation and determine its unknown coefficient or coefficients.  Construct the general solution.     Generalize   Consider the differential equation where .  Suppose that a particular solution has the form   Substitute this expression into the differential equation and determine an expression for in terms of the given constants, when possible.     Anticipate   Under what conditions does your expression for fail to produce a value?  Explain how these conditions are related to the characteristic equation of the corresponding homogeneous differential equation.         Practice: Polynomial and Exponential Forcing   For each differential equation,   Determine the complementary solution.    Propose an appropriate form for a particular solution.    Determine the unknown coefficients.    Construct the general solution.     Begin by working independently before comparing your reasoning with your group members.                                      Investigating Trigonometric Forcing   Consider the differential equation   Although the forcing term contains only a cosine function, differentiation may introduce other trigonometric functions.    Predict   Two students propose the following forms for a particular solution.   Which proposed form do you expect to be successful? Explain your reasoning.     Investigate   Divide your group into two smaller groups and assign one proposed form to each.  Substitute your assigned form into the differential equation and determine whether appropriate coefficients can be found.  Compare your results and explain why one proposed form is insufficient.     Construct   Determine the general solution to the differential equation.     Generalize   Propose an appropriate form for a particular solution when the forcing term is   Explain why both sine and cosine functions should generally appear in the proposed form.         Practice: Trigonometric Forcing   Determine the complementary solution, a particular solution, and the general solution to each differential equation.                         Compare   In the first differential equation, a particular solution involving only a cosine function is sufficient.  Explain why this does not contradict the general strategy of proposing a linear combination of sine and cosine functions.           When the Proposed Form Fails   Consider the differential equations   Both differential equations have exponential forcing terms and the same corresponding homogeneous differential equation.    Compare   For Equation A, propose a particular solution of the form .  For Equation B, propose a particular solution of the form .  Determine whether the unknown coefficients can be found.     Explain   Determine the complementary solution shared by both differential equations.  Use the complementary solution to explain why the proposed form for Equation B cannot produce a particular solution.     Modify   Recall how we constructed additional linearly independent solutions when characteristic roots repeated in SO1.  For Equation B, investigate the modified proposed form   Determine whether a value of can be found.     Construct   Construct the general solution to Equation B.  Explain why multiplying the original proposed form by resolved the difficulty.        Investigating the Role of Multiplicity   Consider the differential equation     Analyze   Determine the characteristic equation, its roots and their multiplicities, and the complementary solution.     Investigate   Three students propose the following forms for a particular solution.   Distribute the proposed forms among your group members and determine which can produce a particular solution.  Compare your results and construct the general solution.     Justify   Recall from SO1 that the substitution transforms the corresponding homogeneous differential equation into .  Use the same substitution in the nonhomogeneous differential equation and determine the resulting equation for .  Explain why a quadratic expression for is now necessary.     Conjecture   Suppose that a linear nonhomogeneous differential equation has forcing term , where , and is a characteristic root of multiplicity .  Conjecture an appropriate form for a particular solution.        Extending the Modification Strategy   Consider the differential equation     Analyze   Determine the complementary solution.  Explain why a proposed particular solution of the form cannot produce the specified forcing term.     Modify   Use the modification strategy developed in the preceding investigations to propose a new functional form for a particular solution.  Determine its unknown coefficients and construct the general solution.     Represent   The following figure compares the forcing function and one particular solution to the differential equation.      f(t)=8*cos(2*t)  g(t)=2*t*sin(2*t)        Forcing function        Particular solution          Describe how the behavior of the particular solution differs from the behavior of the forcing function.     Interpret   Explain how a bounded forcing function can produce an unbounded particular solution.  How is this behavior related to the characteristic roots of the corresponding homogeneous differential equation?     When the functional form suggested by the forcing term overlaps with the complementary solution, the proposed form must be modified.  For the types of forcing terms considered in these investigations, this modification involves multiplying the entire proposed form by an appropriate power of , determined by the multiplicity of the corresponding characteristic root.        Practice: Modifying Proposed Particular Solutions   For each differential equation, determine the complementary solution and decide whether the functional form suggested by the forcing term requires modification.  Determine a particular solution and construct the general solution.                                Connect   Explain how the final differential equation illustrates the same modification strategy even though its forcing term is a constant rather than an exponential or trigonometric function.           Combining Particular Solutions   Consider the following differential equations.     Investigate   Divide your group into two smaller groups.  One group should determine a particular solution to Equation A, while the other determines a particular solution to Equation B.     Conjecture   Use the two particular solutions to construct a particular solution to Equation C.  Verify your conjecture by substitution.     Justify   Suppose that and satisfy   Show that satisfies   Explain how this result allows us to decompose a complicated forcing term into simpler components.     Evaluate   A student claims that the sum of any two solutions to must also be a solution to the same differential equation.  Evaluate this claim and explain how superposition for nonhomogeneous equations differs from superposition for homogeneous equations.           Extending to Higher-Order Differential Equations   The structure of the general solution and the method of undetermined coefficients are not restricted to second-order differential equations.    Investigate   Consider the differential equation   Determine the complementary solution. Propose an appropriate form for a particular solution and determine its unknown coefficients.  Construct the general solution.     Extend   Consider the differential equation   Determine the characteristic roots and their multiplicities.  Use the patterns developed in Investigation 4 to propose an appropriate particular solution.  Determine the general solution.     Generalize   Suppose that an th-order linear differential equation has characteristic polynomial   If its forcing term is , explain how the characteristic polynomial determines whether the proposed form must be modified.           Selecting an Appropriate Particular Solution   Consider the differential equation   We will investigate how different forcing terms affect the proposed form of a particular solution.    Analyze   Determine the complementary solution associated with the differential equation.     Construct   Distribute the following forcing terms among your group members.  For each forcing term, propose an appropriate functional form for a particular solution. Do not determine its coefficients.    Forcing term  Proposed particular solution                                           Generalize   For the forcing terms involving products of polynomials, exponentials, and trigonometric functions, explain how the differentiation properties of these functions inform the proposed form.     Evaluate   Would the same strategy be appropriate if the forcing term were or ?  Explain what makes these forcing terms different from those appearing in the table.           Practice: Selecting and Applying a Solution Strategy   Determine the general solution to each differential equation.  For each equation, explain how the forcing term and the complementary solution together determine the appropriate form of a particular solution.                                      Developing a General Solution Strategy   Draw upon your group's work throughout the preceding investigations to develop a general strategy for solving linear nonhomogeneous differential equations with constant coefficients.    Synthesize   Complete the following table by identifying the proposed form of a particular solution associated with each forcing term.  Assume initially that no modification is required due to overlap with the complementary solution.    Forcing term  Proposed form    Constant     Polynomial of degree                                Modify   Explain how the complementary solution determines whether the proposed form of a particular solution must be modified.  Describe how characteristic root multiplicity determines the necessary modification.     Represent   Develop a graphical representation of the process of solving a linear nonhomogeneous differential equation.  Your representation should communicate the relationships among   The characteristic equation.    The complementary solution.    The forcing term.    The proposed particular solution.    The determined particular solution.    The general solution.              Additional Practice: Initial Value Problems   Solve each initial value problem. Verify that your solution satisfies the differential equation and the specified initial conditions.                         Discuss   Explain why the initial conditions should be applied to the complete general solution rather than to the complementary solution alone.         Additional Practice: Combined Forcing Terms   Determine the general solution to each differential equation.  Use the superposition of particular solutions when appropriate.                         Compare   Explain why the modification strategy must be applied separately to the different components of a combined forcing term.         Additional Practice: Products of Forcing Functions   Determine the complementary solution, an appropriate particular solution, and the general solution to each differential equation.                         Generalize   Explain why multiplying two forcing functions does not generally allow us to obtain a particular solution by multiplying their corresponding particular solutions.         Additional Practice: Higher-Order Equations    Determine the general solution.       Determine the general solution.       Determine the general solution.      Compare   Describe which aspects of the solution process depend on the order of the differential equation and which aspects remain unchanged.         Additional Practice: Evaluating Mathematical Reasoning   Evaluate   A student attempts to solve by proposing   After substitution, the student obtains   The student concludes that the differential equation has no solutions.  Identify the error in the student's reasoning and construct a correct general solution.     Evaluate   Two students propose the following general solutions to   Their proposed solutions are   Determine whether either, both, or neither of the proposed expressions represents the general solution.  Explain what your conclusion suggests about the uniqueness of a particular solution.     Evaluate   A student claims that a general solution to a second-order nonhomogeneous differential equation should contain three arbitrary constants: two from the complementary solution and one from the particular solution.  Evaluate this claim and explain the roles of the arbitrary constants and the determined coefficients.         Additional Practice: Constructing Differential Equations   Reverse the Process   Construct a second-order linear nonhomogeneous differential equation with constant coefficients whose general solution is   Explain how you determined both the differential operator and the forcing term.     Construct   Construct a second-order linear nonhomogeneous differential equation for which a particular solution has the form and neither nor can produce a particular solution.  Determine the general solution to your differential equation.     Construct   Construct two different second-order linear nonhomogeneous differential equations having the same forcing term   Choose the differential equations so that the proposed particular solution requires modification for one equation but not the other.  Determine both general solutions.     Create and Exchange   Construct a linear nonhomogeneous differential equation of order two or three.  Determine its general solution, but provide only the differential equation to another member of your group.  Compare and discuss your solutions.      "
},
{
  "id": "worksheet-SO2-2-1",
  "level": "2",
  "url": "worksheet-SO2.html#worksheet-SO2-2-1",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "   I can solve linear, nonhomogeneous differential equations of any order.    "
},
{
  "id": "SO2-investigation-1",
  "level": "2",
  "url": "worksheet-SO2.html#SO2-investigation-1",
  "type": "Worksheet Exercise",
  "number": "4.2.1",
  "title": "From Homogeneous to Nonhomogeneous Equations.",
  "body": " From Homogeneous to Nonhomogeneous Equations   Consider the following two differential equations.   These differential equations differ only in the expression appearing on the right-hand side.    Recall   Determine the general solution to Equation A using the techniques developed in SO1.  Explain why this family of functions is not a family of solutions to Equation B.     Investigate   Determine whether each of the following functions is a solution to Equation B.   Distribute the computations among your group members and compare your results.     Conjecture   Use your group's results to conjecture a general solution to Equation B.  Describe the relationship between your proposed general solution and the general solution to Equation A.     Compare   Choose two different solutions to Equation B and subtract one from the other.  What relationship does the resulting function have with Equation A?    "
},
{
  "id": "SO2-investigation-1-continued",
  "level": "2",
  "url": "worksheet-SO2.html#SO2-investigation-1-continued",
  "type": "Worksheet Exercise",
  "number": "4.2.2",
  "title": "Justifying the Structure of the General Solution.",
  "body": " Justifying the Structure of the General Solution   Consider a linear nonhomogeneous differential equation of the form   Suppose that is a solution to the corresponding homogeneous differential equation and that is a solution to the nonhomogeneous differential equation.    Justify   Let   Substitute this expression into the nonhomogeneous differential equation and use the properties of and to justify that is a solution.     Establish Completeness   Suppose that is any solution to the nonhomogeneous differential equation.  Show that is a solution to the corresponding homogeneous differential equation.  Explain why this establishes that every solution to the nonhomogeneous differential equation can be written in the form .     The general solution to a linear nonhomogeneous differential equation can be expressed as where    is the general solution to the corresponding homogeneous differential equation, called the complementary solution .     is any single solution to the nonhomogeneous differential equation, called a particular solution .      "
},
{
  "id": "SO2-investigation-2",
  "level": "2",
  "url": "worksheet-SO2.html#SO2-investigation-2",
  "type": "Worksheet Exercise",
  "number": "4.2.3",
  "title": "Constructing a Particular Solution.",
  "body": " Constructing a Particular Solution   Consider the differential equation   We already have a technique for determining the complementary solution. Our attention now turns to determining a particular solution.    Predict   Three students propose the following forms for a particular solution.   Before performing any computations, discuss which proposed form is most likely to produce a particular solution.     Investigate   Distribute the proposed forms among your group members.  Substitute your assigned form into the differential equation and determine whether values of the unknown constants can be found so that the resulting equation holds for every value of .  Compare your results.     Construct   Determine the complementary solution and combine it with your particular solution to construct the general solution.     Generalize   Suppose that the forcing term were instead   Propose an appropriate form for a particular solution without determining its coefficients.  Explain why your proposed form includes more than just a quadratic term.     The process of proposing a functional form for a particular solution and determining its unknown coefficients by substitution is called the method of undetermined coefficients .   "
},
{
  "id": "SO2-investigation-2-continued",
  "level": "2",
  "url": "worksheet-SO2.html#SO2-investigation-2-continued",
  "type": "Worksheet Exercise",
  "number": "4.2.4",
  "title": "Investigating Exponential Forcing.",
  "body": " Investigating Exponential Forcing   Consider the differential equation     Predict   Recall the differentiation properties of exponential functions investigated in SO1.  Use these properties to propose a functional form for a particular solution.     Determine   Substitute your proposed particular solution into the differential equation and determine its unknown coefficient or coefficients.  Construct the general solution.     Generalize   Consider the differential equation where .  Suppose that a particular solution has the form   Substitute this expression into the differential equation and determine an expression for in terms of the given constants, when possible.     Anticipate   Under what conditions does your expression for fail to produce a value?  Explain how these conditions are related to the characteristic equation of the corresponding homogeneous differential equation.    "
},
{
  "id": "SO2-practice-polynomial-exponential",
  "level": "2",
  "url": "worksheet-SO2.html#SO2-practice-polynomial-exponential",
  "type": "Worksheet Exercise",
  "number": "4.2.5",
  "title": "Practice: Polynomial and Exponential Forcing.",
  "body": " Practice: Polynomial and Exponential Forcing   For each differential equation,   Determine the complementary solution.    Propose an appropriate form for a particular solution.    Determine the unknown coefficients.    Construct the general solution.     Begin by working independently before comparing your reasoning with your group members.                               "
},
{
  "id": "SO2-investigation-3",
  "level": "2",
  "url": "worksheet-SO2.html#SO2-investigation-3",
  "type": "Worksheet Exercise",
  "number": "4.2.6",
  "title": "Investigating Trigonometric Forcing.",
  "body": " Investigating Trigonometric Forcing   Consider the differential equation   Although the forcing term contains only a cosine function, differentiation may introduce other trigonometric functions.    Predict   Two students propose the following forms for a particular solution.   Which proposed form do you expect to be successful? Explain your reasoning.     Investigate   Divide your group into two smaller groups and assign one proposed form to each.  Substitute your assigned form into the differential equation and determine whether appropriate coefficients can be found.  Compare your results and explain why one proposed form is insufficient.     Construct   Determine the general solution to the differential equation.     Generalize   Propose an appropriate form for a particular solution when the forcing term is   Explain why both sine and cosine functions should generally appear in the proposed form.    "
},
{
  "id": "SO2-practice-trigonometric",
  "level": "2",
  "url": "worksheet-SO2.html#SO2-practice-trigonometric",
  "type": "Worksheet Exercise",
  "number": "4.2.7",
  "title": "Practice: Trigonometric Forcing.",
  "body": " Practice: Trigonometric Forcing   Determine the complementary solution, a particular solution, and the general solution to each differential equation.                         Compare   In the first differential equation, a particular solution involving only a cosine function is sufficient.  Explain why this does not contradict the general strategy of proposing a linear combination of sine and cosine functions.    "
},
{
  "id": "SO2-investigation-4",
  "level": "2",
  "url": "worksheet-SO2.html#SO2-investigation-4",
  "type": "Worksheet Exercise",
  "number": "4.2.8",
  "title": "When the Proposed Form Fails.",
  "body": " When the Proposed Form Fails   Consider the differential equations   Both differential equations have exponential forcing terms and the same corresponding homogeneous differential equation.    Compare   For Equation A, propose a particular solution of the form .  For Equation B, propose a particular solution of the form .  Determine whether the unknown coefficients can be found.     Explain   Determine the complementary solution shared by both differential equations.  Use the complementary solution to explain why the proposed form for Equation B cannot produce a particular solution.     Modify   Recall how we constructed additional linearly independent solutions when characteristic roots repeated in SO1.  For Equation B, investigate the modified proposed form   Determine whether a value of can be found.     Construct   Construct the general solution to Equation B.  Explain why multiplying the original proposed form by resolved the difficulty.    "
},
{
  "id": "SO2-investigation-4-continued",
  "level": "2",
  "url": "worksheet-SO2.html#SO2-investigation-4-continued",
  "type": "Worksheet Exercise",
  "number": "4.2.9",
  "title": "Investigating the Role of Multiplicity.",
  "body": " Investigating the Role of Multiplicity   Consider the differential equation     Analyze   Determine the characteristic equation, its roots and their multiplicities, and the complementary solution.     Investigate   Three students propose the following forms for a particular solution.   Distribute the proposed forms among your group members and determine which can produce a particular solution.  Compare your results and construct the general solution.     Justify   Recall from SO1 that the substitution transforms the corresponding homogeneous differential equation into .  Use the same substitution in the nonhomogeneous differential equation and determine the resulting equation for .  Explain why a quadratic expression for is now necessary.     Conjecture   Suppose that a linear nonhomogeneous differential equation has forcing term , where , and is a characteristic root of multiplicity .  Conjecture an appropriate form for a particular solution.    "
},
{
  "id": "SO2-investigation-4-trigonometric",
  "level": "2",
  "url": "worksheet-SO2.html#SO2-investigation-4-trigonometric",
  "type": "Worksheet Exercise",
  "number": "4.2.10",
  "title": "Extending the Modification Strategy.",
  "body": " Extending the Modification Strategy   Consider the differential equation     Analyze   Determine the complementary solution.  Explain why a proposed particular solution of the form cannot produce the specified forcing term.     Modify   Use the modification strategy developed in the preceding investigations to propose a new functional form for a particular solution.  Determine its unknown coefficients and construct the general solution.     Represent   The following figure compares the forcing function and one particular solution to the differential equation.      f(t)=8*cos(2*t)  g(t)=2*t*sin(2*t)        Forcing function        Particular solution          Describe how the behavior of the particular solution differs from the behavior of the forcing function.     Interpret   Explain how a bounded forcing function can produce an unbounded particular solution.  How is this behavior related to the characteristic roots of the corresponding homogeneous differential equation?     When the functional form suggested by the forcing term overlaps with the complementary solution, the proposed form must be modified.  For the types of forcing terms considered in these investigations, this modification involves multiplying the entire proposed form by an appropriate power of , determined by the multiplicity of the corresponding characteristic root.   "
},
{
  "id": "SO2-practice-resonance",
  "level": "2",
  "url": "worksheet-SO2.html#SO2-practice-resonance",
  "type": "Worksheet Exercise",
  "number": "4.2.11",
  "title": "Practice: Modifying Proposed Particular Solutions.",
  "body": " Practice: Modifying Proposed Particular Solutions   For each differential equation, determine the complementary solution and decide whether the functional form suggested by the forcing term requires modification.  Determine a particular solution and construct the general solution.                                Connect   Explain how the final differential equation illustrates the same modification strategy even though its forcing term is a constant rather than an exponential or trigonometric function.    "
},
{
  "id": "SO2-investigation-5",
  "level": "2",
  "url": "worksheet-SO2.html#SO2-investigation-5",
  "type": "Worksheet Exercise",
  "number": "4.2.12",
  "title": "Combining Particular Solutions.",
  "body": " Combining Particular Solutions   Consider the following differential equations.     Investigate   Divide your group into two smaller groups.  One group should determine a particular solution to Equation A, while the other determines a particular solution to Equation B.     Conjecture   Use the two particular solutions to construct a particular solution to Equation C.  Verify your conjecture by substitution.     Justify   Suppose that and satisfy   Show that satisfies   Explain how this result allows us to decompose a complicated forcing term into simpler components.     Evaluate   A student claims that the sum of any two solutions to must also be a solution to the same differential equation.  Evaluate this claim and explain how superposition for nonhomogeneous equations differs from superposition for homogeneous equations.    "
},
{
  "id": "SO2-investigation-higher-order",
  "level": "2",
  "url": "worksheet-SO2.html#SO2-investigation-higher-order",
  "type": "Worksheet Exercise",
  "number": "4.2.13",
  "title": "Extending to Higher-Order Differential Equations.",
  "body": " Extending to Higher-Order Differential Equations   The structure of the general solution and the method of undetermined coefficients are not restricted to second-order differential equations.    Investigate   Consider the differential equation   Determine the complementary solution. Propose an appropriate form for a particular solution and determine its unknown coefficients.  Construct the general solution.     Extend   Consider the differential equation   Determine the characteristic roots and their multiplicities.  Use the patterns developed in Investigation 4 to propose an appropriate particular solution.  Determine the general solution.     Generalize   Suppose that an th-order linear differential equation has characteristic polynomial   If its forcing term is , explain how the characteristic polynomial determines whether the proposed form must be modified.    "
},
{
  "id": "SO2-investigation-6",
  "level": "2",
  "url": "worksheet-SO2.html#SO2-investigation-6",
  "type": "Worksheet Exercise",
  "number": "4.2.14",
  "title": "Selecting an Appropriate Particular Solution.",
  "body": " Selecting an Appropriate Particular Solution   Consider the differential equation   We will investigate how different forcing terms affect the proposed form of a particular solution.    Analyze   Determine the complementary solution associated with the differential equation.     Construct   Distribute the following forcing terms among your group members.  For each forcing term, propose an appropriate functional form for a particular solution. Do not determine its coefficients.    Forcing term  Proposed particular solution                                           Generalize   For the forcing terms involving products of polynomials, exponentials, and trigonometric functions, explain how the differentiation properties of these functions inform the proposed form.     Evaluate   Would the same strategy be appropriate if the forcing term were or ?  Explain what makes these forcing terms different from those appearing in the table.    "
},
{
  "id": "SO2-practice-mixed",
  "level": "2",
  "url": "worksheet-SO2.html#SO2-practice-mixed",
  "type": "Worksheet Exercise",
  "number": "4.2.15",
  "title": "Practice: Selecting and Applying a Solution Strategy.",
  "body": " Practice: Selecting and Applying a Solution Strategy   Determine the general solution to each differential equation.  For each equation, explain how the forcing term and the complementary solution together determine the appropriate form of a particular solution.                               "
},
{
  "id": "SO2-synthesis",
  "level": "2",
  "url": "worksheet-SO2.html#SO2-synthesis",
  "type": "Worksheet Exercise",
  "number": "4.2.16",
  "title": "Developing a General Solution Strategy.",
  "body": " Developing a General Solution Strategy   Draw upon your group's work throughout the preceding investigations to develop a general strategy for solving linear nonhomogeneous differential equations with constant coefficients.    Synthesize   Complete the following table by identifying the proposed form of a particular solution associated with each forcing term.  Assume initially that no modification is required due to overlap with the complementary solution.    Forcing term  Proposed form    Constant     Polynomial of degree                                Modify   Explain how the complementary solution determines whether the proposed form of a particular solution must be modified.  Describe how characteristic root multiplicity determines the necessary modification.     Represent   Develop a graphical representation of the process of solving a linear nonhomogeneous differential equation.  Your representation should communicate the relationships among   The characteristic equation.    The complementary solution.    The forcing term.    The proposed particular solution.    The determined particular solution.    The general solution.       "
},
{
  "id": "SO2-practice-ivp",
  "level": "2",
  "url": "worksheet-SO2.html#SO2-practice-ivp",
  "type": "Worksheet Exercise",
  "number": "4.2.17",
  "title": "Additional Practice: Initial Value Problems.",
  "body": " Additional Practice: Initial Value Problems   Solve each initial value problem. Verify that your solution satisfies the differential equation and the specified initial conditions.                         Discuss   Explain why the initial conditions should be applied to the complete general solution rather than to the complementary solution alone.    "
},
{
  "id": "SO2-practice-combined",
  "level": "2",
  "url": "worksheet-SO2.html#SO2-practice-combined",
  "type": "Worksheet Exercise",
  "number": "4.2.18",
  "title": "Additional Practice: Combined Forcing Terms.",
  "body": " Additional Practice: Combined Forcing Terms   Determine the general solution to each differential equation.  Use the superposition of particular solutions when appropriate.                         Compare   Explain why the modification strategy must be applied separately to the different components of a combined forcing term.    "
},
{
  "id": "SO2-practice-products",
  "level": "2",
  "url": "worksheet-SO2.html#SO2-practice-products",
  "type": "Worksheet Exercise",
  "number": "4.2.19",
  "title": "Additional Practice: Products of Forcing Functions.",
  "body": " Additional Practice: Products of Forcing Functions   Determine the complementary solution, an appropriate particular solution, and the general solution to each differential equation.                         Generalize   Explain why multiplying two forcing functions does not generally allow us to obtain a particular solution by multiplying their corresponding particular solutions.    "
},
{
  "id": "SO2-practice-higher-order",
  "level": "2",
  "url": "worksheet-SO2.html#SO2-practice-higher-order",
  "type": "Worksheet Exercise",
  "number": "4.2.20",
  "title": "Additional Practice: Higher-Order Equations.",
  "body": " Additional Practice: Higher-Order Equations    Determine the general solution.       Determine the general solution.       Determine the general solution.      Compare   Describe which aspects of the solution process depend on the order of the differential equation and which aspects remain unchanged.    "
},
{
  "id": "SO2-practice-error-analysis",
  "level": "2",
  "url": "worksheet-SO2.html#SO2-practice-error-analysis",
  "type": "Worksheet Exercise",
  "number": "4.2.21",
  "title": "Additional Practice: Evaluating Mathematical Reasoning.",
  "body": " Additional Practice: Evaluating Mathematical Reasoning   Evaluate   A student attempts to solve by proposing   After substitution, the student obtains   The student concludes that the differential equation has no solutions.  Identify the error in the student's reasoning and construct a correct general solution.     Evaluate   Two students propose the following general solutions to   Their proposed solutions are   Determine whether either, both, or neither of the proposed expressions represents the general solution.  Explain what your conclusion suggests about the uniqueness of a particular solution.     Evaluate   A student claims that a general solution to a second-order nonhomogeneous differential equation should contain three arbitrary constants: two from the complementary solution and one from the particular solution.  Evaluate this claim and explain the roles of the arbitrary constants and the determined coefficients.    "
},
{
  "id": "SO2-practice-construction",
  "level": "2",
  "url": "worksheet-SO2.html#SO2-practice-construction",
  "type": "Worksheet Exercise",
  "number": "4.2.22",
  "title": "Additional Practice: Constructing Differential Equations.",
  "body": " Additional Practice: Constructing Differential Equations   Reverse the Process   Construct a second-order linear nonhomogeneous differential equation with constant coefficients whose general solution is   Explain how you determined both the differential operator and the forcing term.     Construct   Construct a second-order linear nonhomogeneous differential equation for which a particular solution has the form and neither nor can produce a particular solution.  Determine the general solution to your differential equation.     Construct   Construct two different second-order linear nonhomogeneous differential equations having the same forcing term   Choose the differential equations so that the proposed particular solution requires modification for one equation but not the other.  Determine both general solutions.     Create and Exchange   Construct a linear nonhomogeneous differential equation of order two or three.  Determine its general solution, but provide only the differential equation to another member of your group.  Compare and discuss your solutions.    "
},
{
  "id": "worksheet-SO3",
  "level": "1",
  "url": "worksheet-SO3.html",
  "type": "Worksheet",
  "number": "4.3",
  "title": "SO3: Laplace Transforms and Second-Order Differential Equations",
  "body": " SO3: Laplace Transforms and Second-Order Differential Equations     I can use the Laplace transform to solve second-order, linear differential equations.      In SO1 and SO2, we developed techniques for determining solutions to linear homogeneous and nonhomogeneous differential equations with constant coefficients.  Given that we have already developed these techniques, why might we want another way of solving these differential equations?  In this worksheet, we will investigate how the Laplace transform changes the mathematical work involved in solving a second-order initial value problem. We will also investigate the relationships between this technique and those we have already developed.  Throughout these investigations, we will use the notation         Why Develop Another Solution Technique?   Consider the initial value problem     Recall   Use the method of undetermined coefficients to solve the initial value problem.     Analyze   Identify the different types of mathematical work involved in your solution process.  In particular, describe how you used the characteristic polynomial, the forcing term, differentiation, and the initial conditions.     Investigate   Suppose that we replace the forcing term in the original differential equation with each of the following.   Without solving the resulting differential equations, determine an appropriate trial particular solution whenever the method of undetermined coefficients applies.  Explain any difficulties that arise.     Discuss   A student makes the following claim:   Since we already know how to solve second-order linear differential equations, there is no reason to develop another solution technique.   Evaluate this claim using your observations from the preceding tasks.        Changing the Nature of the Problem   Recall from FO3 that applying the Laplace transform to a first-order linear differential equation can produce an algebraic equation.  For example, consider the initial value problem     Recall   Apply the Laplace transform to the initial value problem and determine .  Apply the inverse Laplace transform to determine .     Compare   Consider the original differential equation and the algebraic equation obtained by applying the Laplace transform.  Describe how the nature of the unknown quantity changes between these two equations.  Which mathematical operations are required to isolate the unknown quantity in the transformed equation?     Predict   Suppose that we could similarly transform a second-order linear differential equation into an algebraic equation.  Which portions of the solution process developed in SO2 might no longer be necessary?  What new mathematical work might be required instead?     Identify   What additional relationship involving the Laplace transform would we need to develop before applying this technique to second-order differential equations?           Transforming Second Derivatives   Recall from FO3 that   We will use this relationship to develop an expression for the Laplace transform of a second derivative.    Develop   Suppose that .  Apply the relationship above to to establish that      Verify   Distribute the following functions among your group members.   For your assigned function, compute the Laplace transform of its second derivative in two ways:   Differentiate the function twice and then compute its Laplace transform.    Apply the relationship developed in the preceding task.     Compare your group's results.     Interpret   Compare the expressions for the Laplace transforms of , , and .  Describe the role that initial values play in these expressions.  How might this relationship be useful when solving a second-order initial value problem?           Solving a Homogeneous Initial Value Problem   Consider the initial value problem     Predict   Use the techniques developed in SO1 to determine the general solution to the differential equation.  Do not yet use the initial conditions to determine the arbitrary constants.     Transform   Apply the Laplace transform to both sides of the differential equation.  Use the given initial conditions to obtain an algebraic equation involving .     Isolate   Solve the resulting algebraic equation for .  Factor the denominator of your expression and compare it with the characteristic polynomial of the differential equation.     Invert   Use partial fraction decomposition and the inverse Laplace transform to determine .  Compare your solution with the general solution determined in the first task.        Where Did the Arbitrary Constants Go?   Compare   When using the technique developed in SO1, we first determine a general solution containing arbitrary constants and then use the initial conditions to determine their values.  Did arbitrary constants appear at any point in your Laplace transform solution process?  Explain why or why not.     Investigate   Consider the same differential equation with unspecified initial values:   Apply the Laplace transform and determine an expression for in terms of and .  Use partial fraction decomposition to determine .     Connect   Compare your resulting expression with the general solution   Express and in terms of the initial values and .     Interpret   Explain how the Laplace transform incorporates the initial conditions into the process of determining the coefficients of the solution.  Does the Laplace transform eliminate the need for initial conditions, or does it change how they are used?        Connecting Characteristic Roots and Laplace Transforms   Consider the following initial value problems.     Investigate   Distribute the initial value problems among your group members.  Determine the characteristic roots of your assigned differential equation and solve the initial value problem using the Laplace transform.     Compare   Record your group's collective results in the following table.    Case  Characteristic roots      A       B       C       D          Generalize   Explain how the different types of characteristic roots are reflected in the expressions for .  How are the factors of the denominator related to the functional forms appearing in the solutions?           Incorporating a Forcing Term   Consider the initial value problem     Predict   Use the techniques developed in SO2 to predict the functional form of the general solution to the differential equation.  Identify which terms you expect to arise from the characteristic roots and which you expect to arise from the forcing term.     Transform   Apply the Laplace transform to both sides of the differential equation and incorporate the initial conditions.  Solve the resulting algebraic equation for .     Invert   Use partial fraction decomposition and the inverse Laplace transform to determine the solution to the initial value problem.  Compare the functional form of your solution with your prediction.     Compare   At what point in your solution process did you need to construct a trial particular solution?  At what point did you need to determine its derivatives?  Describe the mathematical work that replaced these steps from the method of undetermined coefficients.        Changing the Forcing Term   Consider the family of initial value problems     Develop   Apply the Laplace transform and determine an expression for in terms of .     Investigate   Distribute the following forcing terms among your group members.   For your assigned forcing term,   Determine .    Determine .    Predict the functional form of by examining the denominator of .    Determine the solution to the initial value problem.        Compare   Record your group's collective results in the following table.    Case    Functional form of    A       B       C       D          Generalize   Which aspects of the Laplace transform solution process remained unchanged as the forcing term changed?  Which aspects depended on the particular forcing term?  Compare these observations with the method of undetermined coefficients.           When the Forcing Term Produces Repeated Factors   Consider the following initial value problems.     Recall   Determine the characteristic roots shared by both differential equations.  If you were using the method of undetermined coefficients, what trial particular solution would you use for each differential equation?  Explain why the two trial forms differ.     Investigate   Divide your group into two smaller groups and assign one initial value problem to each.  Solve your assigned initial value problem using the Laplace transform.     Compare   Compare the expressions for obtained by the two groups.  Explain why one expression contains a repeated factor in its denominator.  How does this affect the corresponding partial fraction decomposition?     Connect   Recall that   Explain how the repeated factor in the denominator accounts for the appearance of in the solution to Initial Value Problem B.  Did you need to modify a trial particular solution when using the Laplace transform?        Investigating the Multiplicity of a Characteristic Root   Consider the following initial value problems.     Investigate   Determine the characteristic roots shared by both differential equations.  Apply the Laplace transform to determine for each initial value problem.  Compare the multiplicities of the factors appearing in the denominators.     Invert   Determine the solutions to both initial value problems.  The following transform relationship may be useful.      Connect   What trial particular solution would be required for Initial Value Problem B if you were using the method of undetermined coefficients?  Explain how the Laplace transform provides an alternative explanation for the appearance of in the solution.     Evaluate   A student claims that a repeated factor in the denominator of always indicates resonance between the forcing term and a characteristic root.  Evaluate this claim using evidence from the two initial value problems.           Comparing Two Solution Techniques   Recall the initial value problem from Investigation 1.   We previously solved this initial value problem using the method of undetermined coefficients. We will now revisit it using the Laplace transform.    Solve   Solve the initial value problem using the Laplace transform.  Compare your solution with the solution obtained in Investigation 1.     Compare   Complete the following table describing the mathematical work involved in each solution technique.    Feature  Undetermined coefficients  Laplace transform    Role of the characteristic polynomial      Treatment of the forcing term      Treatment of initial conditions      Differentiation required      Algebraic techniques required         Evaluate   Which technique did you find more efficient for this particular initial value problem?  Justify your answer by comparing the mathematical work required by the two techniques rather than simply stating a preference.        Choosing an Appropriate Solution Technique   Consider the following initial value problems.     Predict   Without completely solving the initial value problems, discuss which solution technique you would choose for each problem.  Identify specific features of each initial value problem that influence your decision.     Investigate   Select one of the initial value problems above.  Divide your group into two smaller groups and solve the selected initial value problem using two different techniques.     Evaluate   Compare the mathematical work required by the two techniques.  Does your comparison support your original prediction?  Explain why the most appropriate solution technique might depend on the structure of the particular initial value problem.           Developing a General Algebraic Representation   Consider the general second-order linear initial value problem with constant coefficients. where .    Develop   Apply the Laplace transform to both sides of the differential equation.  Incorporate the initial conditions and solve the resulting algebraic equation for .     Interpret   Identify the portions of your expression for resulting from   The characteristic polynomial.    The forcing term.    The initial value of the function.    The initial value of its derivative.        Specialize   Simplify your expression for under each of the following conditions.   Interpret the resulting expressions in terms of the original initial value problem.     Generalize   Explain why the same expression for can be used for both homogeneous and nonhomogeneous second-order linear differential equations with constant coefficients, whenever the required transforms exist.        Synthesis: Developing a General Solution Strategy   Represent   Develop a graphical representation of the process of solving a second-order initial value problem using the Laplace transform.  Your representation should communicate the relationships among   The original differential equation.    The initial conditions.    The transformed algebraic equation.    The expression for .    The inverse Laplace transform.    The solution .        Connect   Describe how the algebraic structure of is related to the functional structure of .  Include the roles of characteristic roots, repeated factors, and forcing terms in your explanation.     Reflect   Return to the question posed at the beginning of this worksheet:   Given that we already know how to solve second-order linear differential equations, why might we want another solution technique?   Develop a response supported by mathematical evidence from at least two investigations in this worksheet.     Evaluate   Does the Laplace transform necessarily reduce the amount of mathematical work involved in solving an initial value problem?  Explain the distinction between reducing the amount of mathematical work and changing the nature of that mathematical work.           Practice: Inverse Laplace Transforms   Determine the inverse Laplace transform of each expression. Use partial fraction decomposition or completing the square when appropriate.                                             Practice: Homogeneous Differential Equations   Solve each initial value problem using the Laplace transform.                               Practice: Nonhomogeneous Differential Equations   Solve each initial value problem using the Laplace transform.                            Practice: Trigonometric Forcing Terms   Solve each initial value problem using the Laplace transform.                      The following transform relationship may be useful.            Practice: Repeated Factors and Resonance   Solve each initial value problem using the Laplace transform.  Identify the source of any repeated factors appearing in the denominator of .                      Recall that            Practice: Nonmonic Differential Equations   Solve each initial value problem using the Laplace transform.                         Compare   Explain how the leading coefficient of the differential equation affects the transformed algebraic equation.           Practice: Evaluating Mathematical Reasoning   Evaluate   A student claims that   Identify the error in the student's expression and justify the correct expression.     Evaluate   A student obtains the expression while solving an initial value problem.  The student concludes that   Identify the error in the student's reasoning and determine the correct inverse Laplace transform.     Evaluate   A student obtains   The student concludes that   Explain how the multiplicity of the factor in the denominator affects the inverse Laplace transform.     Evaluate   A student claims that the denominator of must always be exactly the characteristic polynomial of the original differential equation.  Construct a counterexample and revise the claim to produce a mathematically accurate statement.           Practice: Reversing the Solution Process   Construct   Suppose that solving a homogeneous second-order initial value problem using the Laplace transform produces   Determine a corresponding differential equation and its initial conditions.  Determine the solution to the initial value problem.     Construct   Suppose that a nonhomogeneous second-order initial value problem has zero initial conditions and produces   Construct two different monic second-order linear differential equations with constant coefficients that produce this expression for when paired with zero initial conditions.  Explain why the expression for does not uniquely determine the original differential equation.     Create and Exchange   Construct a second-order linear initial value problem whose solution contains a term of the form .  Solve your initial value problem using the Laplace transform, but provide only the initial value problem to another member of your group.  Compare your solutions and explain the origin of the term .      "
},
{
  "id": "worksheet-SO3-2",
  "level": "2",
  "url": "worksheet-SO3.html#worksheet-SO3-2",
  "type": "Objectives",
  "number": "4.3",
  "title": "",
  "body": "   I can use the Laplace transform to solve second-order, linear differential equations.    "
},
{
  "id": "SO3-investigation-1",
  "level": "2",
  "url": "worksheet-SO3.html#SO3-investigation-1",
  "type": "Worksheet Exercise",
  "number": "4.3.1",
  "title": "Why Develop Another Solution Technique?",
  "body": " Why Develop Another Solution Technique?   Consider the initial value problem     Recall   Use the method of undetermined coefficients to solve the initial value problem.     Analyze   Identify the different types of mathematical work involved in your solution process.  In particular, describe how you used the characteristic polynomial, the forcing term, differentiation, and the initial conditions.     Investigate   Suppose that we replace the forcing term in the original differential equation with each of the following.   Without solving the resulting differential equations, determine an appropriate trial particular solution whenever the method of undetermined coefficients applies.  Explain any difficulties that arise.     Discuss   A student makes the following claim:   Since we already know how to solve second-order linear differential equations, there is no reason to develop another solution technique.   Evaluate this claim using your observations from the preceding tasks.    "
},
{
  "id": "SO3-investigation-1-continued",
  "level": "2",
  "url": "worksheet-SO3.html#SO3-investigation-1-continued",
  "type": "Worksheet Exercise",
  "number": "4.3.2",
  "title": "Changing the Nature of the Problem.",
  "body": " Changing the Nature of the Problem   Recall from FO3 that applying the Laplace transform to a first-order linear differential equation can produce an algebraic equation.  For example, consider the initial value problem     Recall   Apply the Laplace transform to the initial value problem and determine .  Apply the inverse Laplace transform to determine .     Compare   Consider the original differential equation and the algebraic equation obtained by applying the Laplace transform.  Describe how the nature of the unknown quantity changes between these two equations.  Which mathematical operations are required to isolate the unknown quantity in the transformed equation?     Predict   Suppose that we could similarly transform a second-order linear differential equation into an algebraic equation.  Which portions of the solution process developed in SO2 might no longer be necessary?  What new mathematical work might be required instead?     Identify   What additional relationship involving the Laplace transform would we need to develop before applying this technique to second-order differential equations?    "
},
{
  "id": "SO3-investigation-2",
  "level": "2",
  "url": "worksheet-SO3.html#SO3-investigation-2",
  "type": "Worksheet Exercise",
  "number": "4.3.3",
  "title": "Transforming Second Derivatives.",
  "body": " Transforming Second Derivatives   Recall from FO3 that   We will use this relationship to develop an expression for the Laplace transform of a second derivative.    Develop   Suppose that .  Apply the relationship above to to establish that      Verify   Distribute the following functions among your group members.   For your assigned function, compute the Laplace transform of its second derivative in two ways:   Differentiate the function twice and then compute its Laplace transform.    Apply the relationship developed in the preceding task.     Compare your group's results.     Interpret   Compare the expressions for the Laplace transforms of , , and .  Describe the role that initial values play in these expressions.  How might this relationship be useful when solving a second-order initial value problem?    "
},
{
  "id": "SO3-investigation-3",
  "level": "2",
  "url": "worksheet-SO3.html#SO3-investigation-3",
  "type": "Worksheet Exercise",
  "number": "4.3.4",
  "title": "Solving a Homogeneous Initial Value Problem.",
  "body": " Solving a Homogeneous Initial Value Problem   Consider the initial value problem     Predict   Use the techniques developed in SO1 to determine the general solution to the differential equation.  Do not yet use the initial conditions to determine the arbitrary constants.     Transform   Apply the Laplace transform to both sides of the differential equation.  Use the given initial conditions to obtain an algebraic equation involving .     Isolate   Solve the resulting algebraic equation for .  Factor the denominator of your expression and compare it with the characteristic polynomial of the differential equation.     Invert   Use partial fraction decomposition and the inverse Laplace transform to determine .  Compare your solution with the general solution determined in the first task.    "
},
{
  "id": "SO3-investigation-3-continued",
  "level": "2",
  "url": "worksheet-SO3.html#SO3-investigation-3-continued",
  "type": "Worksheet Exercise",
  "number": "4.3.5",
  "title": "Where Did the Arbitrary Constants Go?",
  "body": " Where Did the Arbitrary Constants Go?   Compare   When using the technique developed in SO1, we first determine a general solution containing arbitrary constants and then use the initial conditions to determine their values.  Did arbitrary constants appear at any point in your Laplace transform solution process?  Explain why or why not.     Investigate   Consider the same differential equation with unspecified initial values:   Apply the Laplace transform and determine an expression for in terms of and .  Use partial fraction decomposition to determine .     Connect   Compare your resulting expression with the general solution   Express and in terms of the initial values and .     Interpret   Explain how the Laplace transform incorporates the initial conditions into the process of determining the coefficients of the solution.  Does the Laplace transform eliminate the need for initial conditions, or does it change how they are used?    "
},
{
  "id": "SO3-investigation-3-roots",
  "level": "2",
  "url": "worksheet-SO3.html#SO3-investigation-3-roots",
  "type": "Worksheet Exercise",
  "number": "4.3.6",
  "title": "Connecting Characteristic Roots and Laplace Transforms.",
  "body": " Connecting Characteristic Roots and Laplace Transforms   Consider the following initial value problems.     Investigate   Distribute the initial value problems among your group members.  Determine the characteristic roots of your assigned differential equation and solve the initial value problem using the Laplace transform.     Compare   Record your group's collective results in the following table.    Case  Characteristic roots      A       B       C       D          Generalize   Explain how the different types of characteristic roots are reflected in the expressions for .  How are the factors of the denominator related to the functional forms appearing in the solutions?    "
},
{
  "id": "SO3-investigation-4",
  "level": "2",
  "url": "worksheet-SO3.html#SO3-investigation-4",
  "type": "Worksheet Exercise",
  "number": "4.3.7",
  "title": "Incorporating a Forcing Term.",
  "body": " Incorporating a Forcing Term   Consider the initial value problem     Predict   Use the techniques developed in SO2 to predict the functional form of the general solution to the differential equation.  Identify which terms you expect to arise from the characteristic roots and which you expect to arise from the forcing term.     Transform   Apply the Laplace transform to both sides of the differential equation and incorporate the initial conditions.  Solve the resulting algebraic equation for .     Invert   Use partial fraction decomposition and the inverse Laplace transform to determine the solution to the initial value problem.  Compare the functional form of your solution with your prediction.     Compare   At what point in your solution process did you need to construct a trial particular solution?  At what point did you need to determine its derivatives?  Describe the mathematical work that replaced these steps from the method of undetermined coefficients.    "
},
{
  "id": "SO3-investigation-4-continued",
  "level": "2",
  "url": "worksheet-SO3.html#SO3-investigation-4-continued",
  "type": "Worksheet Exercise",
  "number": "4.3.8",
  "title": "Changing the Forcing Term.",
  "body": " Changing the Forcing Term   Consider the family of initial value problems     Develop   Apply the Laplace transform and determine an expression for in terms of .     Investigate   Distribute the following forcing terms among your group members.   For your assigned forcing term,   Determine .    Determine .    Predict the functional form of by examining the denominator of .    Determine the solution to the initial value problem.        Compare   Record your group's collective results in the following table.    Case    Functional form of    A       B       C       D          Generalize   Which aspects of the Laplace transform solution process remained unchanged as the forcing term changed?  Which aspects depended on the particular forcing term?  Compare these observations with the method of undetermined coefficients.    "
},
{
  "id": "SO3-investigation-5",
  "level": "2",
  "url": "worksheet-SO3.html#SO3-investigation-5",
  "type": "Worksheet Exercise",
  "number": "4.3.9",
  "title": "When the Forcing Term Produces Repeated Factors.",
  "body": " When the Forcing Term Produces Repeated Factors   Consider the following initial value problems.     Recall   Determine the characteristic roots shared by both differential equations.  If you were using the method of undetermined coefficients, what trial particular solution would you use for each differential equation?  Explain why the two trial forms differ.     Investigate   Divide your group into two smaller groups and assign one initial value problem to each.  Solve your assigned initial value problem using the Laplace transform.     Compare   Compare the expressions for obtained by the two groups.  Explain why one expression contains a repeated factor in its denominator.  How does this affect the corresponding partial fraction decomposition?     Connect   Recall that   Explain how the repeated factor in the denominator accounts for the appearance of in the solution to Initial Value Problem B.  Did you need to modify a trial particular solution when using the Laplace transform?    "
},
{
  "id": "SO3-investigation-5-continued",
  "level": "2",
  "url": "worksheet-SO3.html#SO3-investigation-5-continued",
  "type": "Worksheet Exercise",
  "number": "4.3.10",
  "title": "Investigating the Multiplicity of a Characteristic Root.",
  "body": " Investigating the Multiplicity of a Characteristic Root   Consider the following initial value problems.     Investigate   Determine the characteristic roots shared by both differential equations.  Apply the Laplace transform to determine for each initial value problem.  Compare the multiplicities of the factors appearing in the denominators.     Invert   Determine the solutions to both initial value problems.  The following transform relationship may be useful.      Connect   What trial particular solution would be required for Initial Value Problem B if you were using the method of undetermined coefficients?  Explain how the Laplace transform provides an alternative explanation for the appearance of in the solution.     Evaluate   A student claims that a repeated factor in the denominator of always indicates resonance between the forcing term and a characteristic root.  Evaluate this claim using evidence from the two initial value problems.    "
},
{
  "id": "SO3-investigation-6",
  "level": "2",
  "url": "worksheet-SO3.html#SO3-investigation-6",
  "type": "Worksheet Exercise",
  "number": "4.3.11",
  "title": "Comparing Two Solution Techniques.",
  "body": " Comparing Two Solution Techniques   Recall the initial value problem from Investigation 1.   We previously solved this initial value problem using the method of undetermined coefficients. We will now revisit it using the Laplace transform.    Solve   Solve the initial value problem using the Laplace transform.  Compare your solution with the solution obtained in Investigation 1.     Compare   Complete the following table describing the mathematical work involved in each solution technique.    Feature  Undetermined coefficients  Laplace transform    Role of the characteristic polynomial      Treatment of the forcing term      Treatment of initial conditions      Differentiation required      Algebraic techniques required         Evaluate   Which technique did you find more efficient for this particular initial value problem?  Justify your answer by comparing the mathematical work required by the two techniques rather than simply stating a preference.    "
},
{
  "id": "SO3-investigation-6-continued",
  "level": "2",
  "url": "worksheet-SO3.html#SO3-investigation-6-continued",
  "type": "Worksheet Exercise",
  "number": "4.3.12",
  "title": "Choosing an Appropriate Solution Technique.",
  "body": " Choosing an Appropriate Solution Technique   Consider the following initial value problems.     Predict   Without completely solving the initial value problems, discuss which solution technique you would choose for each problem.  Identify specific features of each initial value problem that influence your decision.     Investigate   Select one of the initial value problems above.  Divide your group into two smaller groups and solve the selected initial value problem using two different techniques.     Evaluate   Compare the mathematical work required by the two techniques.  Does your comparison support your original prediction?  Explain why the most appropriate solution technique might depend on the structure of the particular initial value problem.    "
},
{
  "id": "SO3-investigation-7",
  "level": "2",
  "url": "worksheet-SO3.html#SO3-investigation-7",
  "type": "Worksheet Exercise",
  "number": "4.3.13",
  "title": "Developing a General Algebraic Representation.",
  "body": " Developing a General Algebraic Representation   Consider the general second-order linear initial value problem with constant coefficients. where .    Develop   Apply the Laplace transform to both sides of the differential equation.  Incorporate the initial conditions and solve the resulting algebraic equation for .     Interpret   Identify the portions of your expression for resulting from   The characteristic polynomial.    The forcing term.    The initial value of the function.    The initial value of its derivative.        Specialize   Simplify your expression for under each of the following conditions.   Interpret the resulting expressions in terms of the original initial value problem.     Generalize   Explain why the same expression for can be used for both homogeneous and nonhomogeneous second-order linear differential equations with constant coefficients, whenever the required transforms exist.    "
},
{
  "id": "SO3-synthesis",
  "level": "2",
  "url": "worksheet-SO3.html#SO3-synthesis",
  "type": "Worksheet Exercise",
  "number": "4.3.14",
  "title": "Synthesis: Developing a General Solution Strategy.",
  "body": " Synthesis: Developing a General Solution Strategy   Represent   Develop a graphical representation of the process of solving a second-order initial value problem using the Laplace transform.  Your representation should communicate the relationships among   The original differential equation.    The initial conditions.    The transformed algebraic equation.    The expression for .    The inverse Laplace transform.    The solution .        Connect   Describe how the algebraic structure of is related to the functional structure of .  Include the roles of characteristic roots, repeated factors, and forcing terms in your explanation.     Reflect   Return to the question posed at the beginning of this worksheet:   Given that we already know how to solve second-order linear differential equations, why might we want another solution technique?   Develop a response supported by mathematical evidence from at least two investigations in this worksheet.     Evaluate   Does the Laplace transform necessarily reduce the amount of mathematical work involved in solving an initial value problem?  Explain the distinction between reducing the amount of mathematical work and changing the nature of that mathematical work.    "
},
{
  "id": "SO3-practice-inverse",
  "level": "2",
  "url": "worksheet-SO3.html#SO3-practice-inverse",
  "type": "Worksheet Exercise",
  "number": "4.3.15",
  "title": "Practice: Inverse Laplace Transforms.",
  "body": " Practice: Inverse Laplace Transforms   Determine the inverse Laplace transform of each expression. Use partial fraction decomposition or completing the square when appropriate.                                      "
},
{
  "id": "SO3-practice-homogeneous",
  "level": "2",
  "url": "worksheet-SO3.html#SO3-practice-homogeneous",
  "type": "Worksheet Exercise",
  "number": "4.3.16",
  "title": "Practice: Homogeneous Differential Equations.",
  "body": " Practice: Homogeneous Differential Equations   Solve each initial value problem using the Laplace transform.                        "
},
{
  "id": "SO3-practice-nonhomogeneous",
  "level": "2",
  "url": "worksheet-SO3.html#SO3-practice-nonhomogeneous",
  "type": "Worksheet Exercise",
  "number": "4.3.17",
  "title": "Practice: Nonhomogeneous Differential Equations.",
  "body": " Practice: Nonhomogeneous Differential Equations   Solve each initial value problem using the Laplace transform.                        "
},
{
  "id": "SO3-practice-trigonometric",
  "level": "2",
  "url": "worksheet-SO3.html#SO3-practice-trigonometric",
  "type": "Worksheet Exercise",
  "number": "4.3.18",
  "title": "Practice: Trigonometric Forcing Terms.",
  "body": " Practice: Trigonometric Forcing Terms   Solve each initial value problem using the Laplace transform.                      The following transform relationship may be useful.     "
},
{
  "id": "SO3-practice-repeated",
  "level": "2",
  "url": "worksheet-SO3.html#SO3-practice-repeated",
  "type": "Worksheet Exercise",
  "number": "4.3.19",
  "title": "Practice: Repeated Factors and Resonance.",
  "body": " Practice: Repeated Factors and Resonance   Solve each initial value problem using the Laplace transform.  Identify the source of any repeated factors appearing in the denominator of .                      Recall that     "
},
{
  "id": "SO3-practice-nonmonic",
  "level": "2",
  "url": "worksheet-SO3.html#SO3-practice-nonmonic",
  "type": "Worksheet Exercise",
  "number": "4.3.20",
  "title": "Practice: Nonmonic Differential Equations.",
  "body": " Practice: Nonmonic Differential Equations   Solve each initial value problem using the Laplace transform.                         Compare   Explain how the leading coefficient of the differential equation affects the transformed algebraic equation.    "
},
{
  "id": "SO3-practice-error-analysis",
  "level": "2",
  "url": "worksheet-SO3.html#SO3-practice-error-analysis",
  "type": "Worksheet Exercise",
  "number": "4.3.21",
  "title": "Practice: Evaluating Mathematical Reasoning.",
  "body": " Practice: Evaluating Mathematical Reasoning   Evaluate   A student claims that   Identify the error in the student's expression and justify the correct expression.     Evaluate   A student obtains the expression while solving an initial value problem.  The student concludes that   Identify the error in the student's reasoning and determine the correct inverse Laplace transform.     Evaluate   A student obtains   The student concludes that   Explain how the multiplicity of the factor in the denominator affects the inverse Laplace transform.     Evaluate   A student claims that the denominator of must always be exactly the characteristic polynomial of the original differential equation.  Construct a counterexample and revise the claim to produce a mathematically accurate statement.    "
},
{
  "id": "SO3-practice-construction",
  "level": "2",
  "url": "worksheet-SO3.html#SO3-practice-construction",
  "type": "Worksheet Exercise",
  "number": "4.3.22",
  "title": "Practice: Reversing the Solution Process.",
  "body": " Practice: Reversing the Solution Process   Construct   Suppose that solving a homogeneous second-order initial value problem using the Laplace transform produces   Determine a corresponding differential equation and its initial conditions.  Determine the solution to the initial value problem.     Construct   Suppose that a nonhomogeneous second-order initial value problem has zero initial conditions and produces   Construct two different monic second-order linear differential equations with constant coefficients that produce this expression for when paired with zero initial conditions.  Explain why the expression for does not uniquely determine the original differential equation.     Create and Exchange   Construct a second-order linear initial value problem whose solution contains a term of the form .  Solve your initial value problem using the Laplace transform, but provide only the initial value problem to another member of your group.  Compare your solutions and explain the origin of the term .    "
},
{
  "id": "worksheet-SO4",
  "level": "1",
  "url": "worksheet-SO4.html",
  "type": "Worksheet",
  "number": "4.4",
  "title": "SO4: Unit Step and Impulse Functions",
  "body": " SO4: Unit Step and Impulse Functions     I can use the Laplace transform to solve differential equations involving unit step or impulse functions.      In SO2 and SO3, we developed techniques for solving linear nonhomogeneous differential equations.  However, the quantities influencing a system do not necessarily behave in the same way throughout time. A force may be applied after a period of inactivity, removed after a specified amount of time, or applied over an extremely short interval of time.  How can we represent these changes mathematically, and how can we determine their effects on the solutions to differential equations?  Throughout this worksheet, we will use the notation         When the Forcing Term Changes   Consider the initial value problem where                         Interpret   Describe the behavior of the forcing term before and after .  Without solving the differential equation, predict the behavior of its solution on the interval .     Investigate   Determine the solution to the initial value problem on the interval using a previously developed solution technique.  Determine the values that and should have if both quantities remain continuous.     Discuss   Explain how you could use the method of undetermined coefficients to determine the solution for .  Why would this approach become increasingly cumbersome if the forcing term changed several times?     Motivate   What advantages might there be to representing the entire forcing term with a single mathematical expression rather than treating each interval separately?           Representing Changes Using Unit Step Functions   The unit step function, also called the Heaviside function, is defined by   The parameter determines when the function changes from zero to one.             a              Investigate   Distribute the following functions among your group members.   Express your assigned function as a piecewise-defined function and describe its behavior to your group members.     Connect   Match each function above to its corresponding graph.                 Graph 1          Graph 2             Graph 3          Graph 4      Explain how the coefficients of the unit step functions determine the changes in the values of the functions.     Construct   Use unit step functions to represent the function      Generalize   Describe a general strategy for representing a piecewise-constant function using unit step functions.           Transforming Delayed Functions   Develop   Use the definition of the Laplace transform to determine where .  Explain how the unit step function affects the interval over which the integral must be evaluated.     Compare   Consider the following functions.       f(t)=t  g(t)=t-2          Graph 1       Graph 2        Graph 3      Determine which graph corresponds to each function.  Which function represents a horizontal translation of with zero values before ?  Explain why multiplying a function by is not necessarily equivalent to delaying the function.     Develop   Suppose that and .  Begin with the integral   Use the substitution to establish the second shifting theorem:      Apply   Distribute the following functions among your group members and determine their Laplace transforms.   Explain any additional algebraic work required before applying the second shifting theorem.           Solving Differential Equations with Step Forcing   Recall the initial value problem from Investigation 1. where     Represent   Express the forcing term using a unit step function and determine its Laplace transform.     Transform   Apply the Laplace transform to the differential equation and solve the resulting algebraic equation for .  Express your result in the form      Invert   Use partial fraction decomposition to determine   Apply the second shifting theorem to determine the solution .     Interpret   Express your solution as a piecewise-defined function.  Compare the behavior of before and after .  Determine whether and are continuous at .     Extend   Suppose that the forcing term is removed at , so that   Use your previous computations to determine the solution to this modified initial value problem.  Explain why it is unnecessary to repeat the entire solution process.           From Sustained Forcing to Instantaneous Forcing   Suppose that a forcing term acts over a short interval of time.  Consider the family of functions where .                  h=1               h=0.5               h=0.1         Investigate   Complete the following table describing the behavior of .     Pulse height  Pulse width  Area                            Describe what changes and what remains unchanged as approaches zero.     Transform   Use your knowledge of unit step functions to establish that   Evaluate      Formalize   The limiting behavior of these pulses is modeled using the Dirac delta, denoted by .  The Dirac delta is not an ordinary function. It is a generalized function that represents an instantaneous unit impulse.  More generally, for ,   Explain how this transform relationship is motivated by the preceding investigation.     Interpret   Explain the distinction between the forcing terms   What does the coefficient represent in each case?           Solving Differential Equations with Impulse Forcing   Consider the initial value problem     Predict   Describe when the forcing term acts on the system.  Predict whether the solution must return to zero immediately after the impulse has acted. Explain your reasoning.     Transform   Apply the Laplace transform to the differential equation and solve for .  Identify the factor associated with the timing of the impulse.     Invert   Use the second shifting theorem to determine .  Express the solution as a piecewise-defined function.     Investigate   Determine the one-sided limits   Which quantity remains continuous at ?  Which quantity experiences an instantaneous change?     Compare   Compare your solution with the solution obtained in Investigation 4 for the forcing term .      f(t)=2*(1-cos(2*(t-2)))  g(t)=4*sin(2*(t-2))        Graph 1        Graph 2          Match each graph to its corresponding initial value problem.  Explain how the graphical representations reflect the different types of forcing.           Connecting Forcing Terms and Their Effects   Synthesize   Complete the following table.    Forcing term  Description  Laplace transform                             Evaluate   A student claims that whenever a forcing term changes discontinuously, the solution to the differential equation must also change discontinuously.  Evaluate this claim using evidence from Investigations 4 and 6.     Connect   Explain the role of the factor in the Laplace transforms of both delayed functions and impulse functions.  Why does the presence of this factor not necessarily indicate that the original expression represents an impulse?     Reflect   Return to the motivating question from SO3 concerning the value of developing another solution technique.  Explain why the Laplace transform is particularly useful when solving differential equations whose forcing terms change abruptly or act instantaneously.  Support your explanation with mathematical evidence from this worksheet.           Additional Practice: Representing Forcing Terms    Express the following function using unit step functions.       Express the following function using unit step functions.   Determine its Laplace transform.      Express the following function as a piecewise-defined function.   Determine its Laplace transform.      A forcing term initially has magnitude zero. At , it increases to magnitude four. At , it begins decreasing at a constant rate of one unit per unit of time. At , it reaches zero and remains there.  Construct an expression for this forcing term using unit step functions.           Additional Practice: Laplace and Inverse Laplace Transforms    Determine       Determine       Determine       Determine       Determine            Additional Practice: Differential Equations with Step Forcing   Solve each initial value problem using the Laplace transform.                                      Additional Practice: Differential Equations with Impulse Forcing   Solve each initial value problem using the Laplace transform.        Determine the change in at .         Determine the change in at .                Describe the effects of the two impulses on the behavior of the solution.      "
},
{
  "id": "worksheet-SO4-2",
  "level": "2",
  "url": "worksheet-SO4.html#worksheet-SO4-2",
  "type": "Objectives",
  "number": "4.4",
  "title": "",
  "body": "   I can use the Laplace transform to solve differential equations involving unit step or impulse functions.    "
},
{
  "id": "SO4-investigation-1",
  "level": "2",
  "url": "worksheet-SO4.html#SO4-investigation-1",
  "type": "Worksheet Exercise",
  "number": "4.4.1",
  "title": "When the Forcing Term Changes.",
  "body": " When the Forcing Term Changes   Consider the initial value problem where                         Interpret   Describe the behavior of the forcing term before and after .  Without solving the differential equation, predict the behavior of its solution on the interval .     Investigate   Determine the solution to the initial value problem on the interval using a previously developed solution technique.  Determine the values that and should have if both quantities remain continuous.     Discuss   Explain how you could use the method of undetermined coefficients to determine the solution for .  Why would this approach become increasingly cumbersome if the forcing term changed several times?     Motivate   What advantages might there be to representing the entire forcing term with a single mathematical expression rather than treating each interval separately?    "
},
{
  "id": "SO4-investigation-2",
  "level": "2",
  "url": "worksheet-SO4.html#SO4-investigation-2",
  "type": "Worksheet Exercise",
  "number": "4.4.2",
  "title": "Representing Changes Using Unit Step Functions.",
  "body": " Representing Changes Using Unit Step Functions   The unit step function, also called the Heaviside function, is defined by   The parameter determines when the function changes from zero to one.             a              Investigate   Distribute the following functions among your group members.   Express your assigned function as a piecewise-defined function and describe its behavior to your group members.     Connect   Match each function above to its corresponding graph.                 Graph 1          Graph 2             Graph 3          Graph 4      Explain how the coefficients of the unit step functions determine the changes in the values of the functions.     Construct   Use unit step functions to represent the function      Generalize   Describe a general strategy for representing a piecewise-constant function using unit step functions.    "
},
{
  "id": "SO4-investigation-3",
  "level": "2",
  "url": "worksheet-SO4.html#SO4-investigation-3",
  "type": "Worksheet Exercise",
  "number": "4.4.3",
  "title": "Transforming Delayed Functions.",
  "body": " Transforming Delayed Functions   Develop   Use the definition of the Laplace transform to determine where .  Explain how the unit step function affects the interval over which the integral must be evaluated.     Compare   Consider the following functions.       f(t)=t  g(t)=t-2          Graph 1       Graph 2        Graph 3      Determine which graph corresponds to each function.  Which function represents a horizontal translation of with zero values before ?  Explain why multiplying a function by is not necessarily equivalent to delaying the function.     Develop   Suppose that and .  Begin with the integral   Use the substitution to establish the second shifting theorem:      Apply   Distribute the following functions among your group members and determine their Laplace transforms.   Explain any additional algebraic work required before applying the second shifting theorem.    "
},
{
  "id": "SO4-investigation-4",
  "level": "2",
  "url": "worksheet-SO4.html#SO4-investigation-4",
  "type": "Worksheet Exercise",
  "number": "4.4.4",
  "title": "Solving Differential Equations with Step Forcing.",
  "body": " Solving Differential Equations with Step Forcing   Recall the initial value problem from Investigation 1. where     Represent   Express the forcing term using a unit step function and determine its Laplace transform.     Transform   Apply the Laplace transform to the differential equation and solve the resulting algebraic equation for .  Express your result in the form      Invert   Use partial fraction decomposition to determine   Apply the second shifting theorem to determine the solution .     Interpret   Express your solution as a piecewise-defined function.  Compare the behavior of before and after .  Determine whether and are continuous at .     Extend   Suppose that the forcing term is removed at , so that   Use your previous computations to determine the solution to this modified initial value problem.  Explain why it is unnecessary to repeat the entire solution process.    "
},
{
  "id": "SO4-investigation-5",
  "level": "2",
  "url": "worksheet-SO4.html#SO4-investigation-5",
  "type": "Worksheet Exercise",
  "number": "4.4.5",
  "title": "From Sustained Forcing to Instantaneous Forcing.",
  "body": " From Sustained Forcing to Instantaneous Forcing   Suppose that a forcing term acts over a short interval of time.  Consider the family of functions where .                  h=1               h=0.5               h=0.1         Investigate   Complete the following table describing the behavior of .     Pulse height  Pulse width  Area                            Describe what changes and what remains unchanged as approaches zero.     Transform   Use your knowledge of unit step functions to establish that   Evaluate      Formalize   The limiting behavior of these pulses is modeled using the Dirac delta, denoted by .  The Dirac delta is not an ordinary function. It is a generalized function that represents an instantaneous unit impulse.  More generally, for ,   Explain how this transform relationship is motivated by the preceding investigation.     Interpret   Explain the distinction between the forcing terms   What does the coefficient represent in each case?    "
},
{
  "id": "SO4-investigation-6",
  "level": "2",
  "url": "worksheet-SO4.html#SO4-investigation-6",
  "type": "Worksheet Exercise",
  "number": "4.4.6",
  "title": "Solving Differential Equations with Impulse Forcing.",
  "body": " Solving Differential Equations with Impulse Forcing   Consider the initial value problem     Predict   Describe when the forcing term acts on the system.  Predict whether the solution must return to zero immediately after the impulse has acted. Explain your reasoning.     Transform   Apply the Laplace transform to the differential equation and solve for .  Identify the factor associated with the timing of the impulse.     Invert   Use the second shifting theorem to determine .  Express the solution as a piecewise-defined function.     Investigate   Determine the one-sided limits   Which quantity remains continuous at ?  Which quantity experiences an instantaneous change?     Compare   Compare your solution with the solution obtained in Investigation 4 for the forcing term .      f(t)=2*(1-cos(2*(t-2)))  g(t)=4*sin(2*(t-2))        Graph 1        Graph 2          Match each graph to its corresponding initial value problem.  Explain how the graphical representations reflect the different types of forcing.    "
},
{
  "id": "SO4-synthesis",
  "level": "2",
  "url": "worksheet-SO4.html#SO4-synthesis",
  "type": "Worksheet Exercise",
  "number": "4.4.7",
  "title": "Connecting Forcing Terms and Their Effects.",
  "body": " Connecting Forcing Terms and Their Effects   Synthesize   Complete the following table.    Forcing term  Description  Laplace transform                             Evaluate   A student claims that whenever a forcing term changes discontinuously, the solution to the differential equation must also change discontinuously.  Evaluate this claim using evidence from Investigations 4 and 6.     Connect   Explain the role of the factor in the Laplace transforms of both delayed functions and impulse functions.  Why does the presence of this factor not necessarily indicate that the original expression represents an impulse?     Reflect   Return to the motivating question from SO3 concerning the value of developing another solution technique.  Explain why the Laplace transform is particularly useful when solving differential equations whose forcing terms change abruptly or act instantaneously.  Support your explanation with mathematical evidence from this worksheet.    "
},
{
  "id": "SO4-practice-representation",
  "level": "2",
  "url": "worksheet-SO4.html#SO4-practice-representation",
  "type": "Worksheet Exercise",
  "number": "4.4.8",
  "title": "Additional Practice: Representing Forcing Terms.",
  "body": " Additional Practice: Representing Forcing Terms    Express the following function using unit step functions.       Express the following function using unit step functions.   Determine its Laplace transform.      Express the following function as a piecewise-defined function.   Determine its Laplace transform.      A forcing term initially has magnitude zero. At , it increases to magnitude four. At , it begins decreasing at a constant rate of one unit per unit of time. At , it reaches zero and remains there.  Construct an expression for this forcing term using unit step functions.    "
},
{
  "id": "SO4-practice-transforms",
  "level": "2",
  "url": "worksheet-SO4.html#SO4-practice-transforms",
  "type": "Worksheet Exercise",
  "number": "4.4.9",
  "title": "Additional Practice: Laplace and Inverse Laplace Transforms.",
  "body": " Additional Practice: Laplace and Inverse Laplace Transforms    Determine       Determine       Determine       Determine       Determine     "
},
{
  "id": "SO4-practice-step",
  "level": "2",
  "url": "worksheet-SO4.html#SO4-practice-step",
  "type": "Worksheet Exercise",
  "number": "4.4.10",
  "title": "Additional Practice: Differential Equations with Step Forcing.",
  "body": " Additional Practice: Differential Equations with Step Forcing   Solve each initial value problem using the Laplace transform.                               "
},
{
  "id": "SO4-practice-impulse",
  "level": "2",
  "url": "worksheet-SO4.html#SO4-practice-impulse",
  "type": "Worksheet Exercise",
  "number": "4.4.11",
  "title": "Additional Practice: Differential Equations with Impulse Forcing.",
  "body": " Additional Practice: Differential Equations with Impulse Forcing   Solve each initial value problem using the Laplace transform.        Determine the change in at .         Determine the change in at .                Describe the effects of the two impulses on the behavior of the solution.    "
},
{
  "id": "worksheet-SO5",
  "level": "1",
  "url": "worksheet-SO5.html",
  "type": "Worksheet",
  "number": "4.5",
  "title": "SO5: Convolution",
  "body": " SO5: Convolution     I can use the Laplace transform to compute the convolution of two functions.      Throughout mathematics, we have encountered several operations that allow us to combine two functions to produce a new function. These operations include addition, multiplication, and composition.  In this worksheet, we will investigate another operation, called convolution. Unlike ordinary multiplication, convolution incorporates information about the values of functions over an interval.  Our goal is to understand how convolution combines functions, what properties this operation possesses, and how the Laplace transform allows us to compute convolutions.  Throughout this worksheet, assume that the functions under consideration are zero for negative values of their inputs.        Combining Functions   Suppose that two functions are given by     Recall   Determine expressions for each of the following combinations of the functions.      Investigate   Suppose that you want to determine the value of each of these new functions at .  What information about the original functions do you need in each case?  Do any of these operations require knowledge of the values of either function throughout an entire interval?     Consider   Suppose that a quantity is being introduced into a system over time. The rate at which the quantity is introduced is described by .  The contribution of each unit of that quantity changes according to how much time has passed since it was introduced. This behavior is described by .  At a particular time, would it be sufficient to know only the current values of and to determine the total contribution? Explain your reasoning.     Motivate   Describe how an operation involving both multiplication and integration might allow us to combine information from the two functions throughout an interval of time.           Understanding the Convolution Integral   Suppose that a quantity is introduced into a system at a rate described by .  Suppose also that the contribution of each unit of this quantity is described by , where the input of represents the amount of time that has elapsed since the quantity was introduced.  We want to determine the total contribution at time . Let represent a time at which some of the quantity was introduced.              t-\\tau    0    \\tau    t   Quantity introduced  Time observed             Interpret   Suppose that . Complete the following table.    Time introduced  Elapsed time  Contribution per unit                        Explain why the contribution per unit of quantity introduced at time is given by rather than .     Develop   Over a sufficiently short interval of length beginning at time , the amount of quantity introduced is approximately .  Explain why the contribution at time from this quantity is approximately   Describe how we could accumulate these contributions over all introduction times between zero and .     Formalize   The convolution of two functions and is defined by   Explain the role of each of the following components of the convolution integral.     The variable .    The variable .    The expression .    The bounds of integration.              Convolution as an Area of Overlap   Consider the functions                                     We will investigate the convolution of these functions without directly evaluating an integral.    Analyze   For a fixed value of , determine the interval of -values for which .  Explain why the interval depends on .     Interpret   The following diagrams illustrate the functions and for several fixed values of .                    f(\\tau)    g(t-\\tau)     t=1                 f(\\tau)    g(t-\\tau)     t=2.5                 f(\\tau)    g(t-\\tau)     t=4                 f(\\tau)    g(t-\\tau)     t=5.5              Explain why the product is nonzero only where the two rectangular pulses overlap.  Explain why the convolution can be interpreted as the length of the overlapping interval in this example.     Investigate   Distribute the values of in the following table among your group members.  Determine the interval of overlap and the corresponding value of the convolution. Use your results to complete a shared table.     Interval of overlap                                                      Constructing a New Function   Represent   Use the results from the previous investigation to construct a graph of .                    Explain   Identify the intervals on which the convolution is increasing, constant, decreasing, and zero.  Explain each of these behaviors in terms of the changing overlap between the original functions.     Generalize   Use your graphical representation and your understanding of the overlapping intervals to express as a piecewise-defined function.     Predict   Without performing any additional integrations, predict how the convolution would change if each of the following modifications were made independently.     The height of the pulse represented by is doubled.    The width of the pulse represented by is increased from two to three.    The width of the pulse represented by is decreased from three to one.     Justify your predictions using the interpretation of convolution as an area of overlap.           Properties of Convolution   Investigate Commutativity   Consider the two expressions   Predict whether these expressions must produce the same function.  Use the substitution in the first integral to justify your prediction.  What does your result tell you about the importance of the order of the functions in a convolution?     Investigate Linearity   Let , , and be functions, and let be a constant.  Use the definition of convolution and properties of integration to justify the relationships   Explain how the second relationship supports one of your predictions from the previous investigation.     Investigate an Identity   For ordinary multiplication, multiplying a function by the constant function leaves the original function unchanged.  Determine an expression for   Is the constant function an identity for convolution?  Describe the operation performed on when it is convolved with the constant function .           Connecting Convolution and the Laplace Transform   Recall that the Laplace transform converts certain operations on functions into different operations on their transforms.  For example, differentiation in the time domain is closely related to multiplication by in the transform domain.  We will investigate how the Laplace transform behaves when applied to a convolution.    Investigate   Distribute the following pairs of functions among your group members.    Case      A      B      C      D      For your assigned pair of functions, determine      Compare   Share your results with your group members and complete the following table.    Case        A      B      C      D      What relationship do you observe?     Formalize   The relationship you have investigated is known as the convolution theorem.  If and are piecewise continuous and of exponential order, then for sufficiently large .  Explain the significance of this theorem in terms of the operations performed in the time and transform domains.  Explain how this relationship might allow us to compute a convolution without directly evaluating its defining integral.           Using the Convolution Theorem   An equivalent formulation of the convolution theorem is   We will compare this approach to computing a convolution directly from its definition.    Compare Solution Techniques   Consider the functions   Determine their convolution directly from the definition.  Independently, use the convolution theorem to determine the same convolution.  Compare the mathematical work required by the two approaches.     Apply   Use the convolution theorem to determine the convolution of the functions   Explain why the resulting function is not simply .     Reverse the Process   Consider the expression   Express as the product of two expressions whose inverse Laplace transforms are familiar functions.  Use the convolution theorem to express as an integral.  Evaluate the resulting integral.           Making Sense of Convolution   Compare Operations   Complete the following table comparing multiplication and convolution.    Property  Multiplication  Convolution    Definition      Commutative?      Distributes over addition?      Result of combining with       Information needed to determine the result at time          Evaluate   A student claims that   Use a simple example to demonstrate why this claim is not generally true.  State a corrected version of the relationship.     Interpret   Recall the rectangular pulses investigated earlier in this worksheet.  Both original functions are zero at . However, their convolution is nonzero at .  Explain how this is possible and why this behavior could not occur with ordinary multiplication.     Synthesize   Explain what convolution does without simply restating its defining integral.  Your explanation should connect the following ideas.     Translation and reflection.    Multiplication.    Accumulation.    The Laplace transform.              Additional Practice: Reasoning About Convolution    Suppose that and for all .  Is it possible for to be negative? Justify your answer.      Suppose that is zero outside the interval and that is zero outside the interval .  Explain why their convolution must be zero for .  Must the convolution be nonzero for every between zero and six? Explain.      Suppose that   Use graphical reasoning to determine and sketch .  Explain why the resulting graph does not contain a horizontal segment at its maximum value.      A student claims that convolution must always produce a function that is larger than either of the original functions.  Construct a counterexample and explain why the claim is not generally true.           Additional Practice: Computing Convolutions   Use the convolution theorem to determine each convolution.  Where appropriate, use the defining integral to verify your results.                                       Reflect   For which of the preceding examples did the convolution theorem provide a particularly efficient method of computation?  Explain why the convolution theorem does not necessarily simplify every convolution computation.      "
},
{
  "id": "worksheet-SO5-2",
  "level": "2",
  "url": "worksheet-SO5.html#worksheet-SO5-2",
  "type": "Objectives",
  "number": "4.5",
  "title": "",
  "body": "   I can use the Laplace transform to compute the convolution of two functions.    "
},
{
  "id": "SO5-investigation-1",
  "level": "2",
  "url": "worksheet-SO5.html#SO5-investigation-1",
  "type": "Worksheet Exercise",
  "number": "4.5.1",
  "title": "Combining Functions.",
  "body": " Combining Functions   Suppose that two functions are given by     Recall   Determine expressions for each of the following combinations of the functions.      Investigate   Suppose that you want to determine the value of each of these new functions at .  What information about the original functions do you need in each case?  Do any of these operations require knowledge of the values of either function throughout an entire interval?     Consider   Suppose that a quantity is being introduced into a system over time. The rate at which the quantity is introduced is described by .  The contribution of each unit of that quantity changes according to how much time has passed since it was introduced. This behavior is described by .  At a particular time, would it be sufficient to know only the current values of and to determine the total contribution? Explain your reasoning.     Motivate   Describe how an operation involving both multiplication and integration might allow us to combine information from the two functions throughout an interval of time.    "
},
{
  "id": "SO5-investigation-2",
  "level": "2",
  "url": "worksheet-SO5.html#SO5-investigation-2",
  "type": "Worksheet Exercise",
  "number": "4.5.2",
  "title": "Understanding the Convolution Integral.",
  "body": " Understanding the Convolution Integral   Suppose that a quantity is introduced into a system at a rate described by .  Suppose also that the contribution of each unit of this quantity is described by , where the input of represents the amount of time that has elapsed since the quantity was introduced.  We want to determine the total contribution at time . Let represent a time at which some of the quantity was introduced.              t-\\tau    0    \\tau    t   Quantity introduced  Time observed             Interpret   Suppose that . Complete the following table.    Time introduced  Elapsed time  Contribution per unit                        Explain why the contribution per unit of quantity introduced at time is given by rather than .     Develop   Over a sufficiently short interval of length beginning at time , the amount of quantity introduced is approximately .  Explain why the contribution at time from this quantity is approximately   Describe how we could accumulate these contributions over all introduction times between zero and .     Formalize   The convolution of two functions and is defined by   Explain the role of each of the following components of the convolution integral.     The variable .    The variable .    The expression .    The bounds of integration.       "
},
{
  "id": "SO5-investigation-3",
  "level": "2",
  "url": "worksheet-SO5.html#SO5-investigation-3",
  "type": "Worksheet Exercise",
  "number": "4.5.3",
  "title": "Convolution as an Area of Overlap.",
  "body": " Convolution as an Area of Overlap   Consider the functions                                     We will investigate the convolution of these functions without directly evaluating an integral.    Analyze   For a fixed value of , determine the interval of -values for which .  Explain why the interval depends on .     Interpret   The following diagrams illustrate the functions and for several fixed values of .                    f(\\tau)    g(t-\\tau)     t=1                 f(\\tau)    g(t-\\tau)     t=2.5                 f(\\tau)    g(t-\\tau)     t=4                 f(\\tau)    g(t-\\tau)     t=5.5              Explain why the product is nonzero only where the two rectangular pulses overlap.  Explain why the convolution can be interpreted as the length of the overlapping interval in this example.     Investigate   Distribute the values of in the following table among your group members.  Determine the interval of overlap and the corresponding value of the convolution. Use your results to complete a shared table.     Interval of overlap                                               "
},
{
  "id": "SO5-investigation-3-continued",
  "level": "2",
  "url": "worksheet-SO5.html#SO5-investigation-3-continued",
  "type": "Worksheet Exercise",
  "number": "4.5.4",
  "title": "Constructing a New Function.",
  "body": " Constructing a New Function   Represent   Use the results from the previous investigation to construct a graph of .                    Explain   Identify the intervals on which the convolution is increasing, constant, decreasing, and zero.  Explain each of these behaviors in terms of the changing overlap between the original functions.     Generalize   Use your graphical representation and your understanding of the overlapping intervals to express as a piecewise-defined function.     Predict   Without performing any additional integrations, predict how the convolution would change if each of the following modifications were made independently.     The height of the pulse represented by is doubled.    The width of the pulse represented by is increased from two to three.    The width of the pulse represented by is decreased from three to one.     Justify your predictions using the interpretation of convolution as an area of overlap.    "
},
{
  "id": "SO5-investigation-4",
  "level": "2",
  "url": "worksheet-SO5.html#SO5-investigation-4",
  "type": "Worksheet Exercise",
  "number": "4.5.5",
  "title": "Properties of Convolution.",
  "body": " Properties of Convolution   Investigate Commutativity   Consider the two expressions   Predict whether these expressions must produce the same function.  Use the substitution in the first integral to justify your prediction.  What does your result tell you about the importance of the order of the functions in a convolution?     Investigate Linearity   Let , , and be functions, and let be a constant.  Use the definition of convolution and properties of integration to justify the relationships   Explain how the second relationship supports one of your predictions from the previous investigation.     Investigate an Identity   For ordinary multiplication, multiplying a function by the constant function leaves the original function unchanged.  Determine an expression for   Is the constant function an identity for convolution?  Describe the operation performed on when it is convolved with the constant function .    "
},
{
  "id": "SO5-investigation-5",
  "level": "2",
  "url": "worksheet-SO5.html#SO5-investigation-5",
  "type": "Worksheet Exercise",
  "number": "4.5.6",
  "title": "Connecting Convolution and the Laplace Transform.",
  "body": " Connecting Convolution and the Laplace Transform   Recall that the Laplace transform converts certain operations on functions into different operations on their transforms.  For example, differentiation in the time domain is closely related to multiplication by in the transform domain.  We will investigate how the Laplace transform behaves when applied to a convolution.    Investigate   Distribute the following pairs of functions among your group members.    Case      A      B      C      D      For your assigned pair of functions, determine      Compare   Share your results with your group members and complete the following table.    Case        A      B      C      D      What relationship do you observe?     Formalize   The relationship you have investigated is known as the convolution theorem.  If and are piecewise continuous and of exponential order, then for sufficiently large .  Explain the significance of this theorem in terms of the operations performed in the time and transform domains.  Explain how this relationship might allow us to compute a convolution without directly evaluating its defining integral.    "
},
{
  "id": "SO5-investigation-6",
  "level": "2",
  "url": "worksheet-SO5.html#SO5-investigation-6",
  "type": "Worksheet Exercise",
  "number": "4.5.7",
  "title": "Using the Convolution Theorem.",
  "body": " Using the Convolution Theorem   An equivalent formulation of the convolution theorem is   We will compare this approach to computing a convolution directly from its definition.    Compare Solution Techniques   Consider the functions   Determine their convolution directly from the definition.  Independently, use the convolution theorem to determine the same convolution.  Compare the mathematical work required by the two approaches.     Apply   Use the convolution theorem to determine the convolution of the functions   Explain why the resulting function is not simply .     Reverse the Process   Consider the expression   Express as the product of two expressions whose inverse Laplace transforms are familiar functions.  Use the convolution theorem to express as an integral.  Evaluate the resulting integral.    "
},
{
  "id": "SO5-synthesis",
  "level": "2",
  "url": "worksheet-SO5.html#SO5-synthesis",
  "type": "Worksheet Exercise",
  "number": "4.5.8",
  "title": "Making Sense of Convolution.",
  "body": " Making Sense of Convolution   Compare Operations   Complete the following table comparing multiplication and convolution.    Property  Multiplication  Convolution    Definition      Commutative?      Distributes over addition?      Result of combining with       Information needed to determine the result at time          Evaluate   A student claims that   Use a simple example to demonstrate why this claim is not generally true.  State a corrected version of the relationship.     Interpret   Recall the rectangular pulses investigated earlier in this worksheet.  Both original functions are zero at . However, their convolution is nonzero at .  Explain how this is possible and why this behavior could not occur with ordinary multiplication.     Synthesize   Explain what convolution does without simply restating its defining integral.  Your explanation should connect the following ideas.     Translation and reflection.    Multiplication.    Accumulation.    The Laplace transform.       "
},
{
  "id": "SO5-practice-conceptual",
  "level": "2",
  "url": "worksheet-SO5.html#SO5-practice-conceptual",
  "type": "Worksheet Exercise",
  "number": "4.5.9",
  "title": "Additional Practice: Reasoning About Convolution.",
  "body": " Additional Practice: Reasoning About Convolution    Suppose that and for all .  Is it possible for to be negative? Justify your answer.      Suppose that is zero outside the interval and that is zero outside the interval .  Explain why their convolution must be zero for .  Must the convolution be nonzero for every between zero and six? Explain.      Suppose that   Use graphical reasoning to determine and sketch .  Explain why the resulting graph does not contain a horizontal segment at its maximum value.      A student claims that convolution must always produce a function that is larger than either of the original functions.  Construct a counterexample and explain why the claim is not generally true.    "
},
{
  "id": "SO5-practice-computation",
  "level": "2",
  "url": "worksheet-SO5.html#SO5-practice-computation",
  "type": "Worksheet Exercise",
  "number": "4.5.10",
  "title": "Additional Practice: Computing Convolutions.",
  "body": " Additional Practice: Computing Convolutions   Use the convolution theorem to determine each convolution.  Where appropriate, use the defining integral to verify your results.                                       Reflect   For which of the preceding examples did the convolution theorem provide a particularly efficient method of computation?  Explain why the convolution theorem does not necessarily simplify every convolution computation.    "
},
{
  "id": "worksheet-SO6",
  "level": "1",
  "url": "worksheet-SO6.html",
  "type": "Worksheet",
  "number": "4.6",
  "title": "SO6: Applications of Second-Order Differential Equations",
  "body": " SO6: Applications of Second-Order Differential Equations     I can solve applied problems resulting from second-order differential equations.      Throughout this module, we have developed several techniques for solving second-order linear differential equations. We will now investigate how these equations can be used to model physical phenomena.  Our primary focus will be on mechanical systems whose behavior depends on both position and velocity. As we investigate these systems, we will connect the physical characteristics of a system to the mathematical characteristics of its differential equation and solutions.        Modeling a Mass-Spring System   Consider an object of mass attached to a spring on a horizontal surface. The object is also attached to a damper, which resists its motion.  Let denote the displacement of the object from its equilibrium position at time , with positive displacement measured to the right.               m             Spring, k       Damper, c     F(t)       x(t)   Equilibrium            According to Hooke's law, the force exerted by the spring is proportional to the displacement from equilibrium. Assume that the damping force is proportional to the velocity of the object.    Analyze the Forces   Let denote the spring constant and let denote the damping coefficient.  Complete the following table. Pay particular attention to the direction of each force.    Force  Expression  Direction    Spring force      Damping force      External force         Construct   Recall Newton's second law:   Use your expressions for the individual forces to construct a differential equation describing the motion of the object.  Rearrange your equation so that the external force appears alone on the right-hand side.     Interpret   Describe the physical meaning of each of the following conditions.      .     .     .     .     Explain why knowing the initial position alone is insufficient to determine the subsequent motion of the object.           Free, Undamped Motion   Consider a one-kilogram object attached to a spring with spring constant newtons per meter. Assume that there is no damping and no external forcing.    Model   Construct the differential equation describing the motion of the object. Determine its general solution.     Investigate   Distribute the following initial conditions among your group members. Determine the particular solution corresponding to your assigned initial conditions.    Case      A      B      C      D      Share your solutions with your group members. Identify similarities and differences among the four solutions.     Represent   Sketch the solutions corresponding to Cases A, B, and C on the following coordinate grid.                  Generalize   For a free, undamped mass-spring system, determine the characteristic roots in terms of and .  Use your results to determine expressions for the natural angular frequency and the period of the motion.  Which characteristics of the motion depend on the initial conditions? Which depend only on the physical characteristics of the system?           The Effect of Damping   Consider three mass-spring systems. Each system has mass and spring constant , but the damping coefficients differ. There is no external forcing.  In each system, the object is initially displaced one meter from equilibrium and released from rest.    Predict   How do you expect the motion of the object to change as the damping coefficient increases?  Must a damped system oscillate? Must an object pass through its equilibrium position before eventually returning to rest?     Investigate   Distribute the following systems among your group members. For your assigned system, determine the differential equation, its characteristic roots, and the solution satisfying the initial conditions.    System  Damping coefficient    A     B     C        Compare   Match each system to its corresponding graph. Justify your choices using the mathematical forms of the solutions.     f(t)=(4*exp(-t)-exp(-4*t))\/3  g(t)=exp(-t)*(cos(sqrt(3)*t)+sin(sqrt(3)*t)\/sqrt(3))  h(t)=(1+2*t)*exp(-2*t)       Graph 1       Graph 2       Graph 3          Which systems exhibit oscillatory behavior? Which approach equilibrium without oscillating?     Classify   A free, damped mass-spring system is classified as underdamped, critically damped, or overdamped according to the nature of its characteristic roots.  Complete the following table.    Classification  Characteristic roots  Condition on    Underdamped      Critically damped      Overdamped      Determine the damping coefficient that produces critical damping in terms of and .           Forced Motion   Consider a mass-spring system with , , and . The object is initially at rest at its equilibrium position.  An external force described by is applied to the object.    Model and Predict   Construct an initial value problem describing the motion of the object.  Do you expect the object to eventually remain at equilibrium? Explain how the external force influences your prediction.     Solve   Use the method of undetermined coefficients to determine the solution to the initial value problem.  Express your solution as the sum of a complementary solution and a particular solution.     Interpret   Determine the long-term behavior of each component of your solution.  The component that approaches zero as time increases is called the transient response. The persistent periodic component is called the steady-state response.  Identify these components in your solution.     f(t)=-5*exp(-t)+4*exp(-2*t)  g(t)=cos(t)+3*sin(t)  h(t)=f(t)+g(t)        Total response  Steady-state response  Transient response           Explain why the total response eventually becomes nearly indistinguishable from the steady-state response.     Generalize   Suppose that the initial position and velocity of the object are changed, but the mass, spring, damping coefficient, and external force remain unchanged.  Which component of the solution would change? Would the long-term motion of the object change? Justify your reasoning.           Resonance   Consider an undamped mass-spring system with and . The object is initially at rest at its equilibrium position.  Two different external forces are applied to the system in separate experiments.    Experiment  External force    A     B       Predict   Determine the natural angular frequency of the system. Compare it to the angular frequency of each external force.  Based on your previous investigations of nonhomogeneous differential equations, predict how the solutions might differ.     Investigate   Divide your group into two teams. Each team should construct and solve the initial value problem corresponding to one of the experiments.  Share your solutions and explain why the two solution processes differ.     Interpret      f(t)=2*cos(t)-2*cos(2*t)  g(t)=2*t*sin(2*t)       Graph 1       Graph 2         Match each graph to its corresponding experiment.  Describe how the magnitude of the oscillations changes over time in each experiment.  Identify the component of the resonant solution that accounts for its increasing oscillation envelope.     Connect   Explain how the mathematical phenomenon of a forcing term duplicating a complementary solution relates to the physical phenomenon of resonance.  Why might an engineer want to avoid applying a periodic force near a system's natural frequency?  Predict how introducing damping would affect the motion observed in Experiment B.           A Force That Is Removed   Consider an undamped mass-spring system with and . The object is initially at rest at its equilibrium position.  A constant external force of two newtons is applied at time zero. The force is removed at time .    Model   Express the external force as a piecewise-defined function and then as an expression involving the unit step function.  Construct an initial value problem describing the motion of the object.     Transform   Apply the Laplace transform to your initial value problem and isolate .  Explain why the Laplace transform is particularly useful for this model.     Determine the Response   Use the following inverse Laplace transform to determine the motion of the object.   Express your solution both in terms of the unit step function and as a piecewise-defined function.     Interpret      f(t)=2-2*cos(t)  g(t)=-4*cos(t)          t=\\pi    External force          Displacement           Determine the position and velocity of the object at the moment the external force is removed.  Does removing the force cause the object to stop moving? Explain your reasoning.  Describe the subsequent motion of the object.     Compare Solution Techniques   Describe how you could solve this problem without using the Laplace transform.  What information from the solution before would be needed to construct an initial value problem describing the motion after ?           Connecting Mathematics and Physical Behavior   Connect   Complete the following table by describing the mathematical or physical significance of each quantity or condition.    Quantity or condition  Significance                    Complex characteristic roots     Repeated characteristic roots     Transient response     Steady-state response     Resonance        Select a Technique   For each of the following models, identify a solution technique that you would consider using. Justify your choices without solving the equations.        Reflect on the Model   Identify at least two assumptions that we made when constructing our mass-spring model.  Describe a physical situation in which one of these assumptions might no longer be reasonable.  How might violating that assumption change the differential equation or the behavior of its solutions?     Synthesize   Explain how the coefficients, initial conditions, and forcing term of a second-order linear differential equation contribute to the behavior of the system that it models.           Additional Practice: Mechanical Systems   Free Motion   A two-kilogram object is attached to a spring with spring constant eight newtons per meter. The object is displaced three meters in the positive direction and released from rest. Assume that there is no damping.  Construct and solve an initial value problem describing its motion. Determine the amplitude, period, and maximum speed of the object.     Damped Motion   A one-kilogram object is attached to a spring with spring constant nine newtons per meter. The damping coefficient is six newton-seconds per meter.  The object is displaced two meters in the positive direction and released from rest.  Construct and solve an initial value problem describing its motion. Classify the damping and describe the long-term behavior of the object.     Constant Forcing   A one-kilogram object is attached to a spring with spring constant two newtons per meter. The damping coefficient is three newton-seconds per meter.  The object is initially at rest at its equilibrium position when a constant external force of six newtons is applied.  Construct and solve an initial value problem describing its motion. Determine the limiting displacement of the object and explain its physical significance.     Design a System   An engineer wants a two-kilogram mass attached to a spring with spring constant eighteen newtons per meter to exhibit critical damping.  Determine the required damping coefficient. Explain how your answer follows from the characteristic equation.           Additional Practice: Electrical Systems   Second-order differential equations also arise in the study of electrical circuits.  Consider a series circuit containing an inductor, a resistor, a capacitor, and a voltage source. Let denote the charge on the capacitor at time .  The current in the circuit is given by .  The voltage drops across the inductor, resistor, and capacitor are given by the following expressions.   Here, denotes inductance, denotes resistance, and denotes capacitance. Let denote the voltage supplied by the source.    Construct   According to Kirchhoff's voltage law, the sum of the voltage drops around the circuit equals the voltage supplied by the source.  Construct a differential equation describing the charge on the capacitor.     Compare Models   Compare your differential equation to the mass-spring equation. Identify the electrical quantities corresponding to the following mechanical quantities.    Mechanical quantity  Electrical quantity                               Solve   Suppose that and that the voltage source supplies a constant voltage of six volts. Initially, the capacitor is uncharged and there is no current in the circuit.  Construct and solve an initial value problem describing the charge on the capacitor.  Determine an expression for the current in the circuit.     Interpret   Determine the limiting charge on the capacitor and the limiting current in the circuit.  Compare your results to those obtained for the mechanical system subjected to constant forcing.  Explain how two physically different systems can exhibit mathematically equivalent behavior.      "
},
{
  "id": "worksheet-SO6-2",
  "level": "2",
  "url": "worksheet-SO6.html#worksheet-SO6-2",
  "type": "Objectives",
  "number": "4.6",
  "title": "",
  "body": "   I can solve applied problems resulting from second-order differential equations.    "
},
{
  "id": "SO6-investigation-1",
  "level": "2",
  "url": "worksheet-SO6.html#SO6-investigation-1",
  "type": "Worksheet Exercise",
  "number": "4.6.1",
  "title": "Modeling a Mass-Spring System.",
  "body": " Modeling a Mass-Spring System   Consider an object of mass attached to a spring on a horizontal surface. The object is also attached to a damper, which resists its motion.  Let denote the displacement of the object from its equilibrium position at time , with positive displacement measured to the right.               m             Spring, k       Damper, c     F(t)       x(t)   Equilibrium            According to Hooke's law, the force exerted by the spring is proportional to the displacement from equilibrium. Assume that the damping force is proportional to the velocity of the object.    Analyze the Forces   Let denote the spring constant and let denote the damping coefficient.  Complete the following table. Pay particular attention to the direction of each force.    Force  Expression  Direction    Spring force      Damping force      External force         Construct   Recall Newton's second law:   Use your expressions for the individual forces to construct a differential equation describing the motion of the object.  Rearrange your equation so that the external force appears alone on the right-hand side.     Interpret   Describe the physical meaning of each of the following conditions.      .     .     .     .     Explain why knowing the initial position alone is insufficient to determine the subsequent motion of the object.    "
},
{
  "id": "SO6-investigation-2",
  "level": "2",
  "url": "worksheet-SO6.html#SO6-investigation-2",
  "type": "Worksheet Exercise",
  "number": "4.6.2",
  "title": "Free, Undamped Motion.",
  "body": " Free, Undamped Motion   Consider a one-kilogram object attached to a spring with spring constant newtons per meter. Assume that there is no damping and no external forcing.    Model   Construct the differential equation describing the motion of the object. Determine its general solution.     Investigate   Distribute the following initial conditions among your group members. Determine the particular solution corresponding to your assigned initial conditions.    Case      A      B      C      D      Share your solutions with your group members. Identify similarities and differences among the four solutions.     Represent   Sketch the solutions corresponding to Cases A, B, and C on the following coordinate grid.                  Generalize   For a free, undamped mass-spring system, determine the characteristic roots in terms of and .  Use your results to determine expressions for the natural angular frequency and the period of the motion.  Which characteristics of the motion depend on the initial conditions? Which depend only on the physical characteristics of the system?    "
},
{
  "id": "SO6-investigation-3",
  "level": "2",
  "url": "worksheet-SO6.html#SO6-investigation-3",
  "type": "Worksheet Exercise",
  "number": "4.6.3",
  "title": "The Effect of Damping.",
  "body": " The Effect of Damping   Consider three mass-spring systems. Each system has mass and spring constant , but the damping coefficients differ. There is no external forcing.  In each system, the object is initially displaced one meter from equilibrium and released from rest.    Predict   How do you expect the motion of the object to change as the damping coefficient increases?  Must a damped system oscillate? Must an object pass through its equilibrium position before eventually returning to rest?     Investigate   Distribute the following systems among your group members. For your assigned system, determine the differential equation, its characteristic roots, and the solution satisfying the initial conditions.    System  Damping coefficient    A     B     C        Compare   Match each system to its corresponding graph. Justify your choices using the mathematical forms of the solutions.     f(t)=(4*exp(-t)-exp(-4*t))\/3  g(t)=exp(-t)*(cos(sqrt(3)*t)+sin(sqrt(3)*t)\/sqrt(3))  h(t)=(1+2*t)*exp(-2*t)       Graph 1       Graph 2       Graph 3          Which systems exhibit oscillatory behavior? Which approach equilibrium without oscillating?     Classify   A free, damped mass-spring system is classified as underdamped, critically damped, or overdamped according to the nature of its characteristic roots.  Complete the following table.    Classification  Characteristic roots  Condition on    Underdamped      Critically damped      Overdamped      Determine the damping coefficient that produces critical damping in terms of and .    "
},
{
  "id": "SO6-investigation-4",
  "level": "2",
  "url": "worksheet-SO6.html#SO6-investigation-4",
  "type": "Worksheet Exercise",
  "number": "4.6.4",
  "title": "Forced Motion.",
  "body": " Forced Motion   Consider a mass-spring system with , , and . The object is initially at rest at its equilibrium position.  An external force described by is applied to the object.    Model and Predict   Construct an initial value problem describing the motion of the object.  Do you expect the object to eventually remain at equilibrium? Explain how the external force influences your prediction.     Solve   Use the method of undetermined coefficients to determine the solution to the initial value problem.  Express your solution as the sum of a complementary solution and a particular solution.     Interpret   Determine the long-term behavior of each component of your solution.  The component that approaches zero as time increases is called the transient response. The persistent periodic component is called the steady-state response.  Identify these components in your solution.     f(t)=-5*exp(-t)+4*exp(-2*t)  g(t)=cos(t)+3*sin(t)  h(t)=f(t)+g(t)        Total response  Steady-state response  Transient response           Explain why the total response eventually becomes nearly indistinguishable from the steady-state response.     Generalize   Suppose that the initial position and velocity of the object are changed, but the mass, spring, damping coefficient, and external force remain unchanged.  Which component of the solution would change? Would the long-term motion of the object change? Justify your reasoning.    "
},
{
  "id": "SO6-investigation-5",
  "level": "2",
  "url": "worksheet-SO6.html#SO6-investigation-5",
  "type": "Worksheet Exercise",
  "number": "4.6.5",
  "title": "Resonance.",
  "body": " Resonance   Consider an undamped mass-spring system with and . The object is initially at rest at its equilibrium position.  Two different external forces are applied to the system in separate experiments.    Experiment  External force    A     B       Predict   Determine the natural angular frequency of the system. Compare it to the angular frequency of each external force.  Based on your previous investigations of nonhomogeneous differential equations, predict how the solutions might differ.     Investigate   Divide your group into two teams. Each team should construct and solve the initial value problem corresponding to one of the experiments.  Share your solutions and explain why the two solution processes differ.     Interpret      f(t)=2*cos(t)-2*cos(2*t)  g(t)=2*t*sin(2*t)       Graph 1       Graph 2         Match each graph to its corresponding experiment.  Describe how the magnitude of the oscillations changes over time in each experiment.  Identify the component of the resonant solution that accounts for its increasing oscillation envelope.     Connect   Explain how the mathematical phenomenon of a forcing term duplicating a complementary solution relates to the physical phenomenon of resonance.  Why might an engineer want to avoid applying a periodic force near a system's natural frequency?  Predict how introducing damping would affect the motion observed in Experiment B.    "
},
{
  "id": "SO6-investigation-6",
  "level": "2",
  "url": "worksheet-SO6.html#SO6-investigation-6",
  "type": "Worksheet Exercise",
  "number": "4.6.6",
  "title": "A Force That Is Removed.",
  "body": " A Force That Is Removed   Consider an undamped mass-spring system with and . The object is initially at rest at its equilibrium position.  A constant external force of two newtons is applied at time zero. The force is removed at time .    Model   Express the external force as a piecewise-defined function and then as an expression involving the unit step function.  Construct an initial value problem describing the motion of the object.     Transform   Apply the Laplace transform to your initial value problem and isolate .  Explain why the Laplace transform is particularly useful for this model.     Determine the Response   Use the following inverse Laplace transform to determine the motion of the object.   Express your solution both in terms of the unit step function and as a piecewise-defined function.     Interpret      f(t)=2-2*cos(t)  g(t)=-4*cos(t)          t=\\pi    External force          Displacement           Determine the position and velocity of the object at the moment the external force is removed.  Does removing the force cause the object to stop moving? Explain your reasoning.  Describe the subsequent motion of the object.     Compare Solution Techniques   Describe how you could solve this problem without using the Laplace transform.  What information from the solution before would be needed to construct an initial value problem describing the motion after ?    "
},
{
  "id": "SO6-synthesis",
  "level": "2",
  "url": "worksheet-SO6.html#SO6-synthesis",
  "type": "Worksheet Exercise",
  "number": "4.6.7",
  "title": "Connecting Mathematics and Physical Behavior.",
  "body": " Connecting Mathematics and Physical Behavior   Connect   Complete the following table by describing the mathematical or physical significance of each quantity or condition.    Quantity or condition  Significance                    Complex characteristic roots     Repeated characteristic roots     Transient response     Steady-state response     Resonance        Select a Technique   For each of the following models, identify a solution technique that you would consider using. Justify your choices without solving the equations.        Reflect on the Model   Identify at least two assumptions that we made when constructing our mass-spring model.  Describe a physical situation in which one of these assumptions might no longer be reasonable.  How might violating that assumption change the differential equation or the behavior of its solutions?     Synthesize   Explain how the coefficients, initial conditions, and forcing term of a second-order linear differential equation contribute to the behavior of the system that it models.    "
},
{
  "id": "SO6-practice-mechanical",
  "level": "2",
  "url": "worksheet-SO6.html#SO6-practice-mechanical",
  "type": "Worksheet Exercise",
  "number": "4.6.8",
  "title": "Additional Practice: Mechanical Systems.",
  "body": " Additional Practice: Mechanical Systems   Free Motion   A two-kilogram object is attached to a spring with spring constant eight newtons per meter. The object is displaced three meters in the positive direction and released from rest. Assume that there is no damping.  Construct and solve an initial value problem describing its motion. Determine the amplitude, period, and maximum speed of the object.     Damped Motion   A one-kilogram object is attached to a spring with spring constant nine newtons per meter. The damping coefficient is six newton-seconds per meter.  The object is displaced two meters in the positive direction and released from rest.  Construct and solve an initial value problem describing its motion. Classify the damping and describe the long-term behavior of the object.     Constant Forcing   A one-kilogram object is attached to a spring with spring constant two newtons per meter. The damping coefficient is three newton-seconds per meter.  The object is initially at rest at its equilibrium position when a constant external force of six newtons is applied.  Construct and solve an initial value problem describing its motion. Determine the limiting displacement of the object and explain its physical significance.     Design a System   An engineer wants a two-kilogram mass attached to a spring with spring constant eighteen newtons per meter to exhibit critical damping.  Determine the required damping coefficient. Explain how your answer follows from the characteristic equation.    "
},
{
  "id": "SO6-practice-electrical",
  "level": "2",
  "url": "worksheet-SO6.html#SO6-practice-electrical",
  "type": "Worksheet Exercise",
  "number": "4.6.9",
  "title": "Additional Practice: Electrical Systems.",
  "body": " Additional Practice: Electrical Systems   Second-order differential equations also arise in the study of electrical circuits.  Consider a series circuit containing an inductor, a resistor, a capacitor, and a voltage source. Let denote the charge on the capacitor at time .  The current in the circuit is given by .  The voltage drops across the inductor, resistor, and capacitor are given by the following expressions.   Here, denotes inductance, denotes resistance, and denotes capacitance. Let denote the voltage supplied by the source.    Construct   According to Kirchhoff's voltage law, the sum of the voltage drops around the circuit equals the voltage supplied by the source.  Construct a differential equation describing the charge on the capacitor.     Compare Models   Compare your differential equation to the mass-spring equation. Identify the electrical quantities corresponding to the following mechanical quantities.    Mechanical quantity  Electrical quantity                               Solve   Suppose that and that the voltage source supplies a constant voltage of six volts. Initially, the capacitor is uncharged and there is no current in the circuit.  Construct and solve an initial value problem describing the charge on the capacitor.  Determine an expression for the current in the circuit.     Interpret   Determine the limiting charge on the capacitor and the limiting current in the circuit.  Compare your results to those obtained for the mechanical system subjected to constant forcing.  Explain how two physically different systems can exhibit mathematically equivalent behavior.    "
},
{
  "id": "sd1",
  "level": "1",
  "url": "sd1.html",
  "type": "Section",
  "number": "5.1",
  "title": "SD1: Matrix Essentials",
  "body": " SD1: Matrix Essentials     I can use matrix algebra to compute linear combinations, products of matrices, and determinants of matrices, as well as determine when these are not possible.      Matrices   Matrix  matrix (definition)  matrix (square)   A matrix is an array of the form where represents the number of rows in the matrix and represents the number of columns in the matrix.  If , i.e. the number of rows and columns are the same, then we say matrix is a square matrix .      An example of a matrix is given by       A special, particularly useful matrix is called the identity matrix . The identity matrix, denoted , is the matrix with 1s along the diagonal and 0s everywhere else:   We will most frequently use , the identity matrix; we will drop the subscript when referring to and simply refer to it as :       Matrix Algebra   Adding\/Subtracting Matrices  Let and be two matrices. We define their sum\/difference to be    Note : In order to add\/subtract matrices, they must have the row dimension and the same column dimension.     If and then while      Scalar Multiplication of Matrices  Any matrix can be multiplied by a scalar value by multiplying each entry by the scalar:      For matrix and scalar , we have      Multiplication of Two Matrices  Let be an matrix and be an matrix. We define their product to be the matrix given by     A few notes about the matrix product:   It is, in general, not commutative. That is, .    The matrix product is essentially the dot product between rows of and columns of . This is why the columns of have to match the rows of .        If (which is a matrix) and (which is a matrix), then their product is the matrix while the product does not exist because the columns of are not the same dimension as the rows of .      Let and Then Since is a matrix and is a matrix, we can compute as well:       Determinants   Determinant  determinant   The determinant of a matrix is a measurement of how the matrix transforms area\/volume in space. The determinant is only possible with (square) matrices.  The determinant of a matrix is given by   The determinant of a matrix is given by       Let and .  Then, and      "
},
{
  "id": "sd1-2",
  "level": "2",
  "url": "sd1.html#sd1-2",
  "type": "Objectives",
  "number": "5.1",
  "title": "",
  "body": "   I can use matrix algebra to compute linear combinations, products of matrices, and determinants of matrices, as well as determine when these are not possible.    "
},
{
  "id": "def-matrix",
  "level": "2",
  "url": "sd1.html#def-matrix",
  "type": "Definition",
  "number": "5.1.1",
  "title": "Matrix.",
  "body": " Matrix  matrix (definition)  matrix (square)   A matrix is an array of the form where represents the number of rows in the matrix and represents the number of columns in the matrix.  If , i.e. the number of rows and columns are the same, then we say matrix is a square matrix .   "
},
{
  "id": "sec-matrices-3",
  "level": "2",
  "url": "sd1.html#sec-matrices-3",
  "type": "Example",
  "number": "5.1.2",
  "title": "",
  "body": "  An example of a matrix is given by    "
},
{
  "id": "sec-matrices-4",
  "level": "2",
  "url": "sd1.html#sec-matrices-4",
  "type": "Example",
  "number": "5.1.3",
  "title": "",
  "body": "  A special, particularly useful matrix is called the identity matrix . The identity matrix, denoted , is the matrix with 1s along the diagonal and 0s everywhere else:   We will most frequently use , the identity matrix; we will drop the subscript when referring to and simply refer to it as :    "
},
{
  "id": "sec-matrix-algebra-3",
  "level": "2",
  "url": "sd1.html#sec-matrix-algebra-3",
  "type": "Example",
  "number": "5.1.4",
  "title": "",
  "body": "  If and then while    "
},
{
  "id": "sec-matrix-algebra-5",
  "level": "2",
  "url": "sd1.html#sec-matrix-algebra-5",
  "type": "Example",
  "number": "5.1.5",
  "title": "",
  "body": "  For matrix and scalar , we have    "
},
{
  "id": "sec-matrix-algebra-7",
  "level": "2",
  "url": "sd1.html#sec-matrix-algebra-7",
  "type": "Note",
  "number": "5.1.6",
  "title": "",
  "body": " A few notes about the matrix product:   It is, in general, not commutative. That is, .    The matrix product is essentially the dot product between rows of and columns of . This is why the columns of have to match the rows of .     "
},
{
  "id": "sec-matrix-algebra-8",
  "level": "2",
  "url": "sd1.html#sec-matrix-algebra-8",
  "type": "Example",
  "number": "5.1.7",
  "title": "",
  "body": "  If (which is a matrix) and (which is a matrix), then their product is the matrix while the product does not exist because the columns of are not the same dimension as the rows of .   "
},
{
  "id": "sec-matrix-algebra-9",
  "level": "2",
  "url": "sd1.html#sec-matrix-algebra-9",
  "type": "Example",
  "number": "5.1.8",
  "title": "",
  "body": "  Let and Then Since is a matrix and is a matrix, we can compute as well:    "
},
{
  "id": "def-determinant",
  "level": "2",
  "url": "sd1.html#def-determinant",
  "type": "Definition",
  "number": "5.1.9",
  "title": "Determinant.",
  "body": " Determinant  determinant   The determinant of a matrix is a measurement of how the matrix transforms area\/volume in space. The determinant is only possible with (square) matrices.  The determinant of a matrix is given by   The determinant of a matrix is given by    "
},
{
  "id": "sec-matrix-determinants-3",
  "level": "2",
  "url": "sd1.html#sec-matrix-determinants-3",
  "type": "Example",
  "number": "5.1.10",
  "title": "",
  "body": "  Let and .  Then, and    "
},
{
  "id": "sd2",
  "level": "1",
  "url": "sd2.html",
  "type": "Section",
  "number": "5.2",
  "title": "SD2: Eigenvalues &amp; Eigenvectors; Linear Independence",
  "body": " SD2: Eigenvalues & Eigenvectors; Linear Independence     I can find the eigenvalues and eigenvectors for a 2x2 matrix, and determine when any two vectors are linearly independent.      Eigenvalues & Eigenvectors   Eigenvalues & Eigenvectors  eigenvalue  eigenvector   Let be a square matrix. A nonzero vector is called an eigenvector of if there is some scalar value such that the scalar value is called an eigenvalue of .      The matrix has two eigenvalues: and . The corresponding eigenvectors are and .  We can check this by doing the multiplication: which is precisely the same as   For the second eigenpair, we have which is precisely the same as       Finding Eigenvalues   Finding Eigenvalues  The eigenvalues of matrix are the solutions the equation .     Consider the matrix . To find the eigenvalues, we first compute   Next, we find the determinant of the resulting matrix:   Finally, solve the resulting equation: So the matrix has two eigenvalues, and             Finding Eigenvectors   Finding Eigenvectors      "
},
{
  "id": "sd2-2",
  "level": "2",
  "url": "sd2.html#sd2-2",
  "type": "Objectives",
  "number": "5.2",
  "title": "",
  "body": "   I can find the eigenvalues and eigenvectors for a 2x2 matrix, and determine when any two vectors are linearly independent.    "
},
{
  "id": "def-eigenvalue",
  "level": "2",
  "url": "sd2.html#def-eigenvalue",
  "type": "Definition",
  "number": "5.2.1",
  "title": "Eigenvalues &amp; Eigenvectors.",
  "body": " Eigenvalues & Eigenvectors  eigenvalue  eigenvector   Let be a square matrix. A nonzero vector is called an eigenvector of if there is some scalar value such that the scalar value is called an eigenvalue of .   "
},
{
  "id": "sec-systems-eigenvalues-eigenvectors-3",
  "level": "2",
  "url": "sd2.html#sec-systems-eigenvalues-eigenvectors-3",
  "type": "Example",
  "number": "5.2.2",
  "title": "",
  "body": "  The matrix has two eigenvalues: and . The corresponding eigenvectors are and .  We can check this by doing the multiplication: which is precisely the same as   For the second eigenpair, we have which is precisely the same as    "
},
{
  "id": "sec-systems-finding-eigenvalues-3",
  "level": "2",
  "url": "sd2.html#sec-systems-finding-eigenvalues-3",
  "type": "Example",
  "number": "5.2.3",
  "title": "",
  "body": "  Consider the matrix . To find the eigenvalues, we first compute   Next, we find the determinant of the resulting matrix:   Finally, solve the resulting equation: So the matrix has two eigenvalues, and    "
},
{
  "id": "sec-systems-finding-eigenvalues-4",
  "level": "2",
  "url": "sd2.html#sec-systems-finding-eigenvalues-4",
  "type": "Example",
  "number": "5.2.4",
  "title": "",
  "body": "     "
},
{
  "id": "sd3",
  "level": "1",
  "url": "sd3.html",
  "type": "Section",
  "number": "5.3",
  "title": "SD3: Complex &amp; Real Eigenvalues",
  "body": " SD3: Complex & Real Eigenvalues     I can solve a system of differential equations with complex or distinct real eigenvalues.       "
},
{
  "id": "sd3-2",
  "level": "2",
  "url": "sd3.html#sd3-2",
  "type": "Objectives",
  "number": "5.3",
  "title": "",
  "body": "   I can solve a system of differential equations with complex or distinct real eigenvalues.    "
},
{
  "id": "sd4",
  "level": "1",
  "url": "sd4.html",
  "type": "Section",
  "number": "5.4",
  "title": "SD4: Repeated Eigenvalues",
  "body": " SD4: Repeated Eigenvalues     I can solve a system of differential equations with repeated real eigenvalues.       "
},
{
  "id": "sd4-2",
  "level": "2",
  "url": "sd4.html#sd4-2",
  "type": "Objectives",
  "number": "5.4",
  "title": "",
  "body": "   I can solve a system of differential equations with repeated real eigenvalues.    "
},
{
  "id": "sd5",
  "level": "1",
  "url": "sd5.html",
  "type": "Section",
  "number": "5.5",
  "title": "SD5: Phase Plane Analysis",
  "body": " SD5: Phase Plane Analysis     I can describe the qualitative behavior of a system of differential equations by analyzing its phase plane.       "
},
{
  "id": "sd5-2",
  "level": "2",
  "url": "sd5.html#sd5-2",
  "type": "Objectives",
  "number": "5.5",
  "title": "",
  "body": "   I can describe the qualitative behavior of a system of differential equations by analyzing its phase plane.    "
}
]

var ptx_lunr_idx = lunr(function () {
  this.ref('id')
  this.field('title')
  this.field('body')
  this.metadataWhitelist = ['position']

  ptx_lunr_docs.forEach(function (doc) {
    this.add(doc)
  }, this)
})
