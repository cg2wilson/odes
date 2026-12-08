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
  "title": "Analyzing Solutions Using Slope Fields",
  "body": " Analyzing Solutions Using Slope Fields      I can use a slope field to analyze the behaviors of solutions to a first-order differential equation.     In our previous investigations, we developed techniques for determining explicit formulas for solutions to differential equations. However, determining an explicit formula is not always possible or necessary.  Throughout these investigations, your group will examine how information about the derivative of an unknown function can be used to reason about the behavior of that function.  Your group should develop shared graphical representations, mathematical conjectures, and arguments supporting those conjectures. Everyone should be prepared to explain the reasoning behind the group's conclusions.      From Differential Equations to Slope Fields   Consider the differential equation Although we do not know an explicit formula for a solution, the differential equation provides information about the derivative of any solution passing through a particular point.    Interpret   Suppose that is a solution satisfying .  What must be true about ? What does this tell you about the graph of near the point ? What information remains unknown?     Predict   Without computing slopes at individual points, identify regions of the coordinate plane in which solutions must have positive, negative, or zero derivatives.  Justify your predictions using the differential equation.     Construct   Distribute the integer-coordinate points on the following grid among your group members.  At each assigned point, determine the slope of a solution passing through that point. Represent the slope using a short line segment centered at the point.                A blank Cartesian coordinate grid extending from negative two to positive two along both axes, with gridlines at integer values.    Combine your results to produce a shared graphical representation of the differential equation.     Generalize   A graphical representation of a first-order differential equation consisting of short line segments indicating the slopes of possible solutions is called a slope field .  Explain what an individual line segment represents and what the collection of line segments represents. Does the slope field itself represent a solution to the differential equation?         Reading a Slope Field   The following slope field represents a first-order differential equation. For now, investigate the slope field without using an algebraic representation of the differential equation.     f(x,y)=x-y               A Cartesian coordinate plane extending from negative three to positive three along both axes. Short line segments are centered at points spaced one-half unit apart. The slopes vary according to the difference between the horizontal and vertical coordinates of each point.      Observe   Individually examine the slope field and identify at least two mathematical features that you consider significant.  Share your observations and develop a collective description of the slope field.     Analyze   Identify regions of the coordinate plane in which solutions must be increasing or decreasing.  Describe the collection of points at which solutions have horizontal tangents.  Identify collections of points at which solutions appear to have identical slopes.     Construct   Distribute the following initial conditions among your group members.   Sketch the corresponding solution curves directly on the slope field. Extend each curve in both directions as far as the graphical information reasonably permits.  Compare your sketches and explain how the slope segments guided their construction.        Reading a Slope Field (Continued)   Refer to the slope field and solution curves from the preceding investigation.    Compare   Compare the qualitative behavior of the four solution curves.  Which solutions appear to be increasing throughout the displayed interval? Which appear to change from increasing to decreasing or from decreasing to increasing?  Which solutions appear to have local extrema? Classify those extrema.     Conjecture   One of the solution curves may appear to be a straight line.  Use the graphical representation to propose an explicit formula for this solution.  What appears to happen to the other solutions as increases?     Evaluate   Three students make the following claims about the slope field.      Student A: A solution passing through a point where the slope is zero must have a local extremum.     Student B: The line containing all of the horizontal slope segments must itself be a solution.     Student C: All solutions appear to approach the same straight line as increases.     Discuss each claim. Determine which claims are supported by the graphical representation and which require additional mathematical justification.     Connect   The differential equation associated with the slope field is   Use the differential equation to justify your conclusions about increasing and decreasing behavior and horizontal tangents.  Verify whether your conjectured straight-line solution satisfies the differential equation.  Which of your earlier conjectures remain unproven?         Comparing Slope Fields   Consider the following four slope fields. Each represents a different first-order differential equation.   Four slope fields      Slope Field A      f(x,y)=x               A slope field with identical slopes along vertical lines. Segments tilt downward to the left of the vertical axis and upward to its right.       Slope Field B      f(x,y)=y               A slope field with identical slopes along horizontal lines. Segments tilt upward above the horizontal axis and downward below it.         Slope Field C      f(x,y)=x*y               A slope field with horizontal segments along both coordinate axes. Segments tilt upward in the first and third quadrants and downward in the second and fourth quadrants.       Slope Field D      f(x,y)=x+y               A slope field with identical slopes along downward-sloping diagonal lines. Horizontal segments occur along the diagonal through the origin.          Investigate   Assign each slope field to a member of your group.  Develop a mathematical description of your assigned slope field that could allow another person to distinguish it from the remaining slope fields.  Share your descriptions without initially identifying which slope field you investigated.        Comparing Slope Fields (Continued)   Classify   Organize your group's observations in the following table.    Characteristic  A  B  C  D    Locations of zero slopes        Regions of positive slopes        Regions of negative slopes        Identical slopes along horizontal lines?        Identical slopes along vertical lines?        Possible constant solutions?           Match   The four slope fields correspond to the following differential equations.                Match each differential equation with its corresponding slope field.  For each match, develop an argument that explains why the graphical characteristics are consistent with the selected differential equation and inconsistent with the remaining possibilities.     Evaluate   Which graphical characteristics were most useful in distinguishing among the four slope fields?  Would those characteristics alone have been sufficient to determine the differential equations if the four possibilities had not been provided?     Generalize   Describe the graphical characteristics you would expect from slope fields associated with differential equations of the following forms.     Which characteristics are guaranteed by the algebraic structure, and which depend on the particular functions involved?         Same Initial Condition, Different Behavior   Consider the following three slope fields. The point corresponding to the initial condition has been identified in each field.   Three slope fields     Field A      f(x,y)=2-y       (0,1)             A slope field whose slopes are identical along horizontal lines. The slopes become smaller as the vertical coordinate increases, reaching zero at a height of two. The point zero comma one is marked.       Field B      f(x,y)=y       (0,1)             A slope field whose slopes are identical along horizontal lines. The slopes become larger as the vertical coordinate increases. The point zero comma one is marked.       Field C      f(x,y)=1       (0,1)             A slope field in which every segment has slope one. The point zero comma one is marked.         Predict   Estimate the slope of each solution at its initial point.  Based only on the initial value and initial slope, what similarities would you expect the three solution curves to exhibit?     Construct   Distribute the slope fields among your group members.  Sketch the solution satisfying the given initial condition directly on each slope field.  Share your sketches and explain how the surrounding slope segments influence the behavior of each solution.     Compare   Compare the behavior of the three solutions as increases.  Which solution appears to increase at an increasing rate? Which appears to increase at a decreasing rate? Which appears to increase at a constant rate?  Which solutions appear to be bounded above? What graphical evidence supports your conjectures?        Same Initial Condition, Different Behavior (Continued)   Distinguish   A student makes the following claim:   Since the three solutions have the same initial value and the same initial derivative, they must represent the same function.   Develop a response to this claim using evidence from your graphical investigations.  What information does the slope field provide that the initial value and initial derivative alone do not?     Connect   The differential equations associated with Fields A, B, and C are, respectively,             Differentiate both sides of each differential equation with respect to .  Use the resulting expressions for to justify your conclusions about the concavity of the three solution curves near their initial points.     Evaluate   Three students make the following claims.      Student A: A solution with a positive derivative must be concave up.     Student B: A solution can be increasing while its derivative is decreasing.     Student C: A solution whose derivative approaches zero must approach a finite value.     Determine which claims are mathematically valid. Use examples or counterexamples to justify your conclusions.  You may use examples beyond the three provided slope fields.     Generalize   Explain the distinction between the value of a solution, the rate at which the solution changes, and the rate at which that rate of change changes.  How are these three quantities represented graphically?         Evaluating Candidate Solutions   Four students have proposed solution curves for the differential equation represented by the following slope field.     f(x,y)=x  g1(x)=x^2\/2-2  g2(x)=-x^2\/2+2  g3(x)=x^2\/2-1\/2  g4(x)=x\/2+1           A    B    C    D                A slope field with slopes depending only on the horizontal coordinate. Slopes are negative to the left of the vertical axis, zero along that axis, and positive to its right. Curve A is an upward-opening parabola with vertex at zero comma negative two. Curve B is a downward-opening parabola with vertex at zero comma two. Curve C is an upward-opening parabola with vertex at zero comma negative one-half. Curve D is an increasing straight line passing through zero comma one.      Evaluate   Individually examine the four proposed solution curves.  Determine which curves appear consistent with the slope field and which do not.  Discuss any disagreements within your group.     Justify   For each curve that your group considers inconsistent with the slope field, identify a specific point or region that provides evidence supporting your conclusion.  For each remaining curve, describe the graphical evidence supporting its classification.     Interpret   Is it possible to use a slope field to conclusively determine that a proposed function is not a solution?  Is it equally straightforward to conclusively determine that a proposed function is a solution? Explain.        Evaluating Candidate Solutions (Continued)   The following claims concern slope fields and solution curves in general, rather than a particular differential equation.    Discuss   Classify each claim as necessarily true, necessarily false, or dependent on additional information.      Claim A: A solution curve must have the slope indicated by the differential equation at every point through which it passes.     Claim B: A curve having the increasing and decreasing behavior indicated by a slope field must be a solution.     Claim C: Two distinct solution curves cannot intersect.     Claim D: A solution curve passing through several points where the slope is zero must be constant.     Claim E: A differentiable curve agreeing with every displayed slope segment through which it passes must be a solution.     Develop mathematical arguments supporting your classifications. Revise any incorrect claims to make them mathematically valid.     Investigate   Suppose that slope fields are constructed using only points whose coordinates are integers.  Consider the differential equations   Explain why the two differential equations produce identical slope segments at every sampled point.  Must their solutions be identical? Justify your conclusion.     Generalize   Explain the distinction between the derivative information provided by a differential equation and the derivative information displayed in a slope field.  How does this distinction affect the conclusions that can be drawn from a graphical representation?         Reverse-Engineering Slope Fields   In the preceding investigations, you examined graphical representations of differential equations. We now reverse this process.  Your instructor will assign your group one of the following challenges.      Challenge A   Construct a differential equation whose slope field has horizontal segments precisely along the line .     Challenge B   Construct a differential equation whose slope field has identical slopes along each vertical line but not along each horizontal line.       Challenge C   Construct a differential equation whose slope field has identical slopes along each horizontal line but not along each vertical line.     Challenge D   Construct a differential equation whose slope field has positive slopes in Quadrants II and IV and negative slopes in Quadrants I and III.       Challenge E   Construct a differential equation whose slope field has no horizontal segments and whose slopes depend on both variables.     Challenge F   Construct a differential equation whose slope field has horizontal segments precisely along the unit circle .       Construct   Develop a differential equation satisfying your assigned challenge.  Justify mathematically why its slope field must have the specified graphical characteristics.     Represent   Construct a graphical representation of your differential equation. Select points strategically to emphasize the characteristics specified in your challenge.  Sketch at least two possible solution curves and describe their qualitative behavior.        Reverse-Engineering Slope Fields (Continued)   Exchange and Review   Exchange your slope field and assigned challenge with another group, but do not provide your differential equation.  Examine the other group's graphical representation and propose a differential equation that could produce it.  Justify your proposal using graphical evidence.     Compare   Compare your proposed differential equation with the equation originally constructed by the other group.  If the equations differ, investigate whether both satisfy the assigned challenge and whether both are consistent with the displayed slope segments.     Extend   Return to your group's original differential equation.  Construct a different differential equation whose slope field has the same locations of positive, negative, and zero slopes.  Explain how the two slope fields would be similar and how they would differ.     Reflect   Does specifying a collection of qualitative characteristics uniquely determine a differential equation?  What additional graphical or numerical information might help distinguish among possible differential equations?         Developing a Collective Understanding   Draw upon your group's work throughout the preceding investigations to develop responses to the following questions.  Your responses should communicate mathematical ideas rather than simply describe computational procedures.     Explain the relationship among a differential equation, a slope field, an initial condition, and a solution curve.  What mathematical information does each representation provide?      Suppose that you are provided with a slope field but not its associated differential equation.  Develop a strategy for investigating the qualitative behavior of solutions represented by the slope field.  Identify the graphical features you would examine and explain why those features are mathematically meaningful.      Explain how a slope field can provide information about increasing and decreasing behavior, local extrema, concavity, and long-term behavior.  Which of these characteristics can be determined directly from individual slope segments? Which require examining how slopes change along a solution?      Explain the distinction between a mathematical conjecture based on a slope field and a conclusion established using the associated differential equation.  Provide an example from the preceding investigations that illustrates this distinction.      A student claims that studying a differential equation without determining an explicit solution is mathematically unproductive.  Develop a collective response to this claim using evidence from your group's investigations.  Your response should address both the usefulness and the limitations of slope fields as tools for understanding differential equations.      "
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
  "id": "sd1",
  "level": "1",
  "url": "sd1.html",
  "type": "Section",
  "number": "4.1",
  "title": "SD1: Matrix Essentials",
  "body": " SD1: Matrix Essentials     I can use matrix algebra to compute linear combinations, products of matrices, and determinants of matrices, as well as determine when these are not possible.      Matrices   Matrix  matrix (definition)  matrix (square)   A matrix is an array of the form where represents the number of rows in the matrix and represents the number of columns in the matrix.  If , i.e. the number of rows and columns are the same, then we say matrix is a square matrix .      An example of a matrix is given by       A special, particularly useful matrix is called the identity matrix . The identity matrix, denoted , is the matrix with 1s along the diagonal and 0s everywhere else:   We will most frequently use , the identity matrix; we will drop the subscript when referring to and simply refer to it as :       Matrix Algebra   Adding\/Subtracting Matrices  Let and be two matrices. We define their sum\/difference to be    Note : In order to add\/subtract matrices, they must have the row dimension and the same column dimension.     If and then while      Scalar Multiplication of Matrices  Any matrix can be multiplied by a scalar value by multiplying each entry by the scalar:      For matrix and scalar , we have      Multiplication of Two Matrices  Let be an matrix and be an matrix. We define their product to be the matrix given by     A few notes about the matrix product:   It is, in general, not commutative. That is, .    The matrix product is essentially the dot product between rows of and columns of . This is why the columns of have to match the rows of .        If (which is a matrix) and (which is a matrix), then their product is the matrix while the product does not exist because the columns of are not the same dimension as the rows of .      Let and Then Since is a matrix and is a matrix, we can compute as well:       Determinants   Determinant  determinant   The determinant of a matrix is a measurement of how the matrix transforms area\/volume in space. The determinant is only possible with (square) matrices.  The determinant of a matrix is given by   The determinant of a matrix is given by       Let and .  Then, and      "
},
{
  "id": "sd1-2",
  "level": "2",
  "url": "sd1.html#sd1-2",
  "type": "Objectives",
  "number": "4.1",
  "title": "",
  "body": "   I can use matrix algebra to compute linear combinations, products of matrices, and determinants of matrices, as well as determine when these are not possible.    "
},
{
  "id": "def-matrix",
  "level": "2",
  "url": "sd1.html#def-matrix",
  "type": "Definition",
  "number": "4.1.1",
  "title": "Matrix.",
  "body": " Matrix  matrix (definition)  matrix (square)   A matrix is an array of the form where represents the number of rows in the matrix and represents the number of columns in the matrix.  If , i.e. the number of rows and columns are the same, then we say matrix is a square matrix .   "
},
{
  "id": "sec-matrices-3",
  "level": "2",
  "url": "sd1.html#sec-matrices-3",
  "type": "Example",
  "number": "4.1.2",
  "title": "",
  "body": "  An example of a matrix is given by    "
},
{
  "id": "sec-matrices-4",
  "level": "2",
  "url": "sd1.html#sec-matrices-4",
  "type": "Example",
  "number": "4.1.3",
  "title": "",
  "body": "  A special, particularly useful matrix is called the identity matrix . The identity matrix, denoted , is the matrix with 1s along the diagonal and 0s everywhere else:   We will most frequently use , the identity matrix; we will drop the subscript when referring to and simply refer to it as :    "
},
{
  "id": "sec-matrix-algebra-3",
  "level": "2",
  "url": "sd1.html#sec-matrix-algebra-3",
  "type": "Example",
  "number": "4.1.4",
  "title": "",
  "body": "  If and then while    "
},
{
  "id": "sec-matrix-algebra-5",
  "level": "2",
  "url": "sd1.html#sec-matrix-algebra-5",
  "type": "Example",
  "number": "4.1.5",
  "title": "",
  "body": "  For matrix and scalar , we have    "
},
{
  "id": "sec-matrix-algebra-7",
  "level": "2",
  "url": "sd1.html#sec-matrix-algebra-7",
  "type": "Note",
  "number": "4.1.6",
  "title": "",
  "body": " A few notes about the matrix product:   It is, in general, not commutative. That is, .    The matrix product is essentially the dot product between rows of and columns of . This is why the columns of have to match the rows of .     "
},
{
  "id": "sec-matrix-algebra-8",
  "level": "2",
  "url": "sd1.html#sec-matrix-algebra-8",
  "type": "Example",
  "number": "4.1.7",
  "title": "",
  "body": "  If (which is a matrix) and (which is a matrix), then their product is the matrix while the product does not exist because the columns of are not the same dimension as the rows of .   "
},
{
  "id": "sec-matrix-algebra-9",
  "level": "2",
  "url": "sd1.html#sec-matrix-algebra-9",
  "type": "Example",
  "number": "4.1.8",
  "title": "",
  "body": "  Let and Then Since is a matrix and is a matrix, we can compute as well:    "
},
{
  "id": "def-determinant",
  "level": "2",
  "url": "sd1.html#def-determinant",
  "type": "Definition",
  "number": "4.1.9",
  "title": "Determinant.",
  "body": " Determinant  determinant   The determinant of a matrix is a measurement of how the matrix transforms area\/volume in space. The determinant is only possible with (square) matrices.  The determinant of a matrix is given by   The determinant of a matrix is given by    "
},
{
  "id": "sec-matrix-determinants-3",
  "level": "2",
  "url": "sd1.html#sec-matrix-determinants-3",
  "type": "Example",
  "number": "4.1.10",
  "title": "",
  "body": "  Let and .  Then, and    "
},
{
  "id": "sd2",
  "level": "1",
  "url": "sd2.html",
  "type": "Section",
  "number": "4.2",
  "title": "SD2: Eigenvalues &amp; Eigenvectors; Linear Independence",
  "body": " SD2: Eigenvalues & Eigenvectors; Linear Independence     I can find the eigenvalues and eigenvectors for a 2x2 matrix, and determine when any two vectors are linearly independent.      Eigenvalues & Eigenvectors   Eigenvalues & Eigenvectors  eigenvalue  eigenvector   Let be a square matrix. A nonzero vector is called an eigenvector of if there is some scalar value such that the scalar value is called an eigenvalue of .      The matrix has two eigenvalues: and . The corresponding eigenvectors are and .  We can check this by doing the multiplication: which is precisely the same as   For the second eigenpair, we have which is precisely the same as       Finding Eigenvalues   Finding Eigenvalues  The eigenvalues of matrix are the solutions the equation .     Consider the matrix . To find the eigenvalues, we first compute   Next, we find the determinant of the resulting matrix:   Finally, solve the resulting equation: So the matrix has two eigenvalues, and             Finding Eigenvectors   Finding Eigenvectors      "
},
{
  "id": "sd2-2",
  "level": "2",
  "url": "sd2.html#sd2-2",
  "type": "Objectives",
  "number": "4.2",
  "title": "",
  "body": "   I can find the eigenvalues and eigenvectors for a 2x2 matrix, and determine when any two vectors are linearly independent.    "
},
{
  "id": "def-eigenvalue",
  "level": "2",
  "url": "sd2.html#def-eigenvalue",
  "type": "Definition",
  "number": "4.2.1",
  "title": "Eigenvalues &amp; Eigenvectors.",
  "body": " Eigenvalues & Eigenvectors  eigenvalue  eigenvector   Let be a square matrix. A nonzero vector is called an eigenvector of if there is some scalar value such that the scalar value is called an eigenvalue of .   "
},
{
  "id": "sec-systems-eigenvalues-eigenvectors-3",
  "level": "2",
  "url": "sd2.html#sec-systems-eigenvalues-eigenvectors-3",
  "type": "Example",
  "number": "4.2.2",
  "title": "",
  "body": "  The matrix has two eigenvalues: and . The corresponding eigenvectors are and .  We can check this by doing the multiplication: which is precisely the same as   For the second eigenpair, we have which is precisely the same as    "
},
{
  "id": "sec-systems-finding-eigenvalues-3",
  "level": "2",
  "url": "sd2.html#sec-systems-finding-eigenvalues-3",
  "type": "Example",
  "number": "4.2.3",
  "title": "",
  "body": "  Consider the matrix . To find the eigenvalues, we first compute   Next, we find the determinant of the resulting matrix:   Finally, solve the resulting equation: So the matrix has two eigenvalues, and    "
},
{
  "id": "sec-systems-finding-eigenvalues-4",
  "level": "2",
  "url": "sd2.html#sec-systems-finding-eigenvalues-4",
  "type": "Example",
  "number": "4.2.4",
  "title": "",
  "body": "     "
},
{
  "id": "sd3",
  "level": "1",
  "url": "sd3.html",
  "type": "Section",
  "number": "4.3",
  "title": "SD3: Complex &amp; Real Eigenvalues",
  "body": " SD3: Complex & Real Eigenvalues     I can solve a system of differential equations with complex or distinct real eigenvalues.       "
},
{
  "id": "sd3-2",
  "level": "2",
  "url": "sd3.html#sd3-2",
  "type": "Objectives",
  "number": "4.3",
  "title": "",
  "body": "   I can solve a system of differential equations with complex or distinct real eigenvalues.    "
},
{
  "id": "sd4",
  "level": "1",
  "url": "sd4.html",
  "type": "Section",
  "number": "4.4",
  "title": "SD4: Repeated Eigenvalues",
  "body": " SD4: Repeated Eigenvalues     I can solve a system of differential equations with repeated real eigenvalues.       "
},
{
  "id": "sd4-2",
  "level": "2",
  "url": "sd4.html#sd4-2",
  "type": "Objectives",
  "number": "4.4",
  "title": "",
  "body": "   I can solve a system of differential equations with repeated real eigenvalues.    "
},
{
  "id": "sd5",
  "level": "1",
  "url": "sd5.html",
  "type": "Section",
  "number": "4.5",
  "title": "SD5: Phase Plane Analysis",
  "body": " SD5: Phase Plane Analysis     I can describe the qualitative behavior of a system of differential equations by analyzing its phase plane.       "
},
{
  "id": "sd5-2",
  "level": "2",
  "url": "sd5.html#sd5-2",
  "type": "Objectives",
  "number": "4.5",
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
