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
  "body": " FO1: Solutions to Differential Equations     I can determine if a function or family of functions is a solution to a given differential equation, classify a differential equation as linear or nonlinear, and identify its order.      Throughout your previous mathematics courses, you have encountered many situations in which you were asked to solve an equation. For example, consider the algebraic equation To solve this equation is to determine the values of which satisfy the relationship described by the equation. In this case, the solutions are the numbers and .  In this course, we will be interested in a different kind of equation. Rather than determining an unknown number, we will frequently be interested in determining an unknown function. Further, our equations will describe relationships between quantities and their rates of change.  For example, suppose that we are interested in the behavior of a population over time. We may not know the size of the population at every moment in time, but we may know something about how the population changes. Perhaps the rate at which the population grows is proportional to the current size of the population.  Can we use information about the rate of change of the population to determine the size of the population at any moment in time?  Questions such as this motivate our study of differential equations. Before developing techniques for solving differential equations, however, we need to establish what a differential equation is and what it means for a function to be a solution.    What Is a Differential Equation?   (Ordinary\/Partial) Differential Equation  differential equation (ordinary)  differential equation (partial)   A differential equation is an equation involving one or more derivatives of an unknown function. The equation may also involve the function itself and its independent variables.  There are two kinds of differential equations that we will distinguish:   An ordinary differential equation (ODE) involves derivatives of an unknown function with respect to a single independent variable.    A partial differential equation (PDE) involves partial derivatives of an unknown function of multiple independent variables.     In this course, we will restrict our focus to ordinary differential equations.      An example of an ordinary differential equation is the familiar This equation asks the question: What functions have a derivative equal to ?  From our study of antiderivatives, we know that the functions satisfying this condition are given by where is an arbitrary constant. We can check that these functions satisfy the differential equation by differentiating: Thus, regardless of the value of , the derivative of is equal to .  Notice that the differential equation does not determine a single function. Rather, it determines an entire family of functions which share a particular mathematical property.   A family of functions satisfying .    In , vary the value of and observe how the graph of the function changes.  Although changing translates the graph vertically, it does not change the derivative of the function. In particular, at any fixed value of , every member of the family has the same slope.     Although we may not know the function described by a differential equation, the equation itself provides us with information about the function.  For example, the differential equation tells us that any solution must have a negative derivative when is negative, a derivative equal to zero when , and a positive derivative when is positive.  Consequently, even without explicitly determining a solution, we know that any solution defined on an open interval containing zero must decrease to the left of zero and increase to the right of zero. Such a solution must have a local minimum at .  Thus, there is a distinction between knowing an explicit formula for a function and knowing something about the behavior of that function. This distinction will be important throughout our study of differential equations.     Other examples of ordinary differential equations are  and   In each of these equations, the unknown quantity is a function. In the first and third equations, the dependent variable is and the independent variable is . In the second equation, the dependent variable is and the independent variable is .  The letters used to represent the dependent and independent variables do not determine the mathematical roles of those variables. We must identify those roles from the context of the equation.     We will use several different notations for derivatives throughout this course. For example, if is a function of , then and Similarly, we will use to denote the th derivative of with respect to .  When the independent variable represents time, we may also encounter the notation These notations represent the same mathematical operations, but different notations may be more convenient in different contexts.     Below are examples of partial differential equations.  The wave equation:   The heat equation:   In both equations, the unknown function depends on two independent variables. For example, in the heat equation, might represent the temperature at position and time along a thin metal rod.  The partial derivatives appearing in the equation describe how the temperature changes with respect to position and time. The equation establishes a relationship between these different kinds of change.     Describing Change with a Differential Equation   Suppose that represents the size of a population at time , measured in years. Further, suppose that the population grows at a rate proportional to its current size.  Since represents the rate of change of the population, we can express this relationship mathematically as where is a positive constant of proportionality.  If , for example, then If the population is currently 1000, then the population is increasing at a rate of individuals per year.  If the population is instead 2000, then the population is increasing at a rate of individuals per year.  Notice that the rate of change of the population is not constant. Rather, the rate of change depends on the current size of the population.  The differential equation does not directly tell us the size of the population at any particular time. Instead, it establishes a relationship between the size of the population and the rate at which the population changes.     Many of the differential equations that we encounter throughout this course will arise from relationships between measurable quantities. For example,   The rate of change of a population may depend on the size of the population.    The rate at which an object cools may depend on the difference between the temperature of the object and the temperature of its surroundings.    The acceleration of an object attached to a spring may depend on the position and velocity of the object.   In each of these situations, we can use information about how quantities are related to their rates of change to construct a differential equation.  Once we have constructed a differential equation, we can investigate its solutions to learn about the behavior of the quantities being modeled.     Testing Solutions to ODEs  Now that we have established what a differential equation is, we turn our attention to what it means for a function to be a solution to a differential equation.   Solution to a Differential Equation  differential equation (solution to)   A solution to a differential equation on an interval is a function which has the required derivatives and satisfies the differential equation at every point in .  In particular, if a differential equation is given by then a function is a solution on an interval if for every , with all expressions in the equation defined.     There is an important distinction between determining a solution to a differential equation and determining whether a given function is a solution to a differential equation.  To determine a solution, we must construct a function which satisfies the conditions imposed by the equation. To test a solution, however, we are already given a function and simply need to determine whether that function satisfies the equation.  Throughout this course, we will develop several techniques for determining solutions to differential equations. Regardless of the technique used to obtain a solution, however, we can always return to the definition of a solution to verify our result.    Testing a Solution to a Differential Equation  To determine whether a given function is a solution to a differential equation:   Identify the dependent variable, independent variable, and derivatives appearing in the differential equation.    Determine the required derivatives of the proposed solution.    Substitute the proposed solution and its derivatives into the differential equation.    Simplify the resulting expressions and determine whether the equation is satisfied throughout the interval under consideration.     If the proposed solution contains arbitrary constants, we must also determine whether the equation is satisfied for every value of those constants or only for particular values.     Determine whether the functions are solutions to the differential equation   For the first function, we have Substituting into the differential equation gives Since this equation is satisfied for every , we conclude that is a solution.  For the second function, we have Substituting into the differential equation gives This equation is not satisfied for any real value of . Thus, is not a solution to the differential equation.      Consider the differential equation Determine whether is a solution.  Differentiating the proposed solution gives Substituting into the differential equation gives This equation is satisfied when and when . However, it is not satisfied throughout any interval of positive length.  Consequently, is not a solution to the differential equation on any interval of positive length.     A function is not necessarily a solution to a differential equation simply because the equation is satisfied at one or more particular values of the independent variable. The equation must be satisfied at every point in the interval on which the function is claimed to be a solution.    Testing a Solution Involving Higher-Order Derivatives   Determine whether is a solution to the differential equation   Since the second derivative of the dependent variable appears in the differential equation, we must determine both the first and second derivatives of the proposed solution: Substituting into the differential equation gives Thus, is a solution on .  Similarly, we can show that is also a solution to the differential equation. Notice that these two solutions are different functions, but both satisfy the same relationship between the function and its second derivative.     Family of Solutions  differential equation (family of solutions)   A family of solutions to a differential equation is a collection of functions, each of which is a solution to the differential equation.  We will frequently describe such a collection of functions using one or more arbitrary constants. For example, represents a collection of functions obtained by assigning different values to the constants .  If every function in the collection is a solution to the differential equation for the allowed values of the constants, then the collection is a family of solutions.     Exponential Growth   Consider the differential equation where is a fixed constant.  We claim that the family of functions is a family of solutions to the differential equation.  Differentiating, we obtain Since this relationship is satisfied regardless of the value of , every member of the family is a solution to the differential equation.  Notice that the constants and play different roles. The value of is specified by the differential equation, while the value of distinguishes different solutions to that differential equation.  Further, since the constant represents the value of the dependent variable when .   The mathematical roles of the constants and in the family .    In , first vary the value of while keeping fixed. Notice that changing changes the initial value of the solution but does not change the differential equation.  Next, keep fixed and vary the value of . Notice that changing changes the relationship between the function and its derivative.  When is positive, the sign of determines the behavior of the solution:   If is positive, then the function exhibits exponential growth.    If is negative, then the function exhibits exponential decay.    If , then the function is constant.     What happens when ? Notice that the zero function is a solution regardless of the value of .  This differential equation is one of the simplest mathematical models of growth and decay. Although few populations can grow exponentially indefinitely due to constraints in their environments, this equation provides a foundation for constructing more realistic mathematical models.     We must distinguish between a parameter appearing in a differential equation and an arbitrary constant appearing in a family of solutions.  Changing a parameter in a differential equation may change the relationship that its solutions must satisfy. Changing an arbitrary constant in a family of solutions selects a different function satisfying the same relationship.    Determining Parameters in a Proposed Solution   For which values of is the function a solution to the differential equation   Differentiating the proposed solution gives Substituting into the differential equation, we obtain Since for every real value of , we must have Thus, or . Consequently, the functions are both solutions to the differential equation.  Notice that we were able to use an algebraic equation to determine which members of a proposed family of functions satisfy a differential equation.  We will make use of this observation when we develop techniques for solving higher-order differential equations in Module SO.     Intervals of Validity   Consider the differential equation and the proposed solution Differentiating, we obtain Further, Thus, the proposed solution satisfies the differential equation whenever .  However, the function and its derivative are both undefined at . Consequently, we cannot say that is a solution on .   The expression describes solutions to on two separate intervals.    f(x)=-1\/x        I_1=(-\\infty,0)    I_2=(0,\\infty)           As illustrated in , the function has two separate branches. The branch to the left of zero is a solution on the interval , while the branch to the right of zero is a solution on the interval .  Notice that both branches are increasing. This is consistent with the differential equation, since is positive whenever .     When describing a solution to a differential equation, we are often interested not only in the function itself, but also in the interval on which the function is a solution.  An expression may satisfy the algebraic relationship described by a differential equation wherever it is defined, but this does not imply that the expression is a solution on every interval.  Further, the mathematical interval on which a solution is defined may differ from the interval on which the solution is meaningful in the context of an applied problem.    General and Particular Solutions  differential equation (general solution)  differential equation (particular solution)   A general solution to a differential equation on an interval is a description of all solutions to the differential equation on that interval.  A particular solution is an individual solution to the differential equation.  When a general solution is expressed as a family of functions involving arbitrary constants, we can obtain particular solutions by assigning specific values to those constants.      Consider again the differential equation We have already shown that the family is a family of solutions to the differential equation.  In fact, we know from our study of antiderivatives that any two antiderivatives of on an interval must differ by a constant. Thus, every solution to the differential equation on an interval must be of the form Consequently, this family is the general solution to the differential equation.  The functions  and are examples of particular solutions to the differential equation.     Showing that a family of functions consists entirely of solutions to a differential equation does not, by itself, establish that the family is the general solution. To establish that a family is the general solution, we must also establish that every solution to the differential equation on the interval under consideration is represented by that family.     Consider the differential equation We claim that the family is a family of solutions.  Differentiating twice gives Substituting into the differential equation gives Thus, every member of the family is a solution to the differential equation.  However, notice that the function is also a solution to the differential equation, but there is no constant for which for every .  Consequently, although is a family of solutions, it is not the general solution to the differential equation on .     Initial Conditions and Initial Value Problems  initial condition  initial value problem   An initial condition specifies the value of a solution or one of its derivatives at a particular value of the independent variable.  A differential equation together with one or more initial conditions specified at the same value of the independent variable is called an initial value problem (IVP).  A solution to an initial value problem must satisfy both the differential equation and all of the specified initial conditions.      Consider the initial value problem The general solution to the differential equation is given by To determine which member of the family satisfies the initial condition, we substitute into the general solution: Thus, the solution to the initial value problem is    An initial condition selects a member of the family of solutions to .    In , vary the coordinates of the point representing the initial condition .  Since the general solution is given by , the initial condition requires that Consequently, the solution to the initial value problem is given by   Can you identify two different initial conditions which select the same particular solution?  Notice that the differential equation describes a property shared by an entire family of functions. The initial condition provides additional information which allows us to distinguish a particular member of that family.     Initial Conditions and Exponential Growth   Suppose that a population satisfies the differential equation From , we know that functions of the form are solutions to this differential equation.  Suppose that the initial size of the population is 500 individuals. Then our initial condition is Substituting into the family of solutions gives Thus, a solution to the initial value problem is   If the initial population were instead 1000 individuals, then the corresponding solution would be   Although the two populations have different sizes at any given time, they satisfy the same relationship between population size and rate of change. That relationship is described by the differential equation.     Motion of an Object in Free-Fall   Suppose that an object is falling under the influence of gravity. Neglecting air resistance and taking the upward direction to be positive, the acceleration of the object is given by where represents the position of the object and is the positive magnitude of the acceleration due to gravity.  Determine the position function knowing that the initial position of the object is 1000 meters above the ground and its initial velocity is meters per second.  Mathematically, we are interested in solving the initial value problem   You likely would have encountered this kind of problem when learning about antiderivatives. To determine the position function, we first integrate acceleration to determine velocity: Since , we have and hence   Next, we integrate velocity to determine position: Since , we have Consequently, the solution to the initial value problem is   To verify our solution, notice that Further, Thus, our solution satisfies both the differential equation and the two initial conditions.  Although the position function is mathematically defined for every real value of , our model is only physically meaningful for times between the beginning of the observation and the moment at which the object reaches the ground.     In the preceding example, integrating the acceleration function twice gives rise to two arbitrary constants: Notice that Thus, the arbitrary constants correspond to the initial position and initial velocity of the object.  Knowing the acceleration of the object does not uniquely determine its motion. Objects having the same acceleration may begin at different positions or with different velocities.  In many of the problems we will encounter throughout this course, a differential equation involving an th derivative will require appropriate initial conditions to determine a unique solution.  However, specifying initial conditions does not automatically guarantee that a solution exists or that the solution is unique.     Determine which of the following functions are solutions to the differential equation For each proposed solution, justify your conclusion.                             Use your results to propose a family of solutions to the differential equation.      Show that the family of functions is a family of solutions to the differential equation where is a fixed constant.  What is the mathematical role of the constant ? What is the mathematical role of the constant ?      Consider the differential equation Show that the families and are both families of solutions to the differential equation.  Now consider the family Is every member of this family also a solution to the differential equation?      Let  and Show that each of these functions is a solution to the differential equation on the interval .  What about the function   Can you identify another interval on which all four functions are solutions to the differential equation?    In the preceding exercises, we have encountered situations in which adding two solutions to a differential equation results in another solution to the same differential equation. We will now investigate whether this is a property of all differential equations or only certain kinds of differential equations.   Linear Combination of Functions  linear combination (functions)   Let be functions defined on a common interval and let be constants.  A function of the form is called a linear combination of the functions .      Consider the differential equation We can show that the functions are both solutions to the differential equation.  Now consider the linear combination Differentiating twice, we obtain Substituting into the differential equation gives Thus, every linear combination of and is also a solution to the differential equation.  Consequently, by identifying just two solutions to the differential equation, we have been able to construct an entire family of solutions.      Consider instead the differential equation We have already shown that the function is a solution on .  Is the function also a solution?  Differentiating gives However, Since on , we conclude that is not a solution to the differential equation.  Thus, multiplying a solution to a differential equation by a constant does not necessarily result in another solution.      Consider the differential equation The functions are both solutions to the differential equation.  However, their sum is given by Differentiating gives Thus, their sum is not a solution to the differential equation.  Interestingly, their average is given by which is a solution to the differential equation.  Thus, some linear combinations of solutions to this differential equation are themselves solutions, while others are not.    The preceding examples illustrate that the ability to construct new solutions from existing solutions depends on the mathematical structure of the differential equation. There is a particularly important class of differential equations, called linear homogeneous differential equations, for which linear combinations of solutions are guaranteed to be solutions.   Principle of Superposition  principle of superposition   Let be solutions to the same linear homogeneous differential equation on a common interval . Then any linear combination is also a solution to the differential equation on , where are arbitrary constants.     The principle of superposition will be particularly useful when we begin solving higher-order differential equations in Module SO and systems of differential equations in Module SD.  Rather than attempting to determine an entire family of solutions at once, we will frequently determine several individual solutions and then construct a family of solutions by taking linear combinations of those individual solutions.  To understand when we can make use of the principle of superposition, we must first establish what it means for a differential equation to be linear and homogeneous.     Classifying Differential Equations  We have now encountered several different kinds of differential equations. Although all of these equations describe relationships involving functions and their derivatives, the mathematical structures of the equations may be quite different.  As we develop techniques for solving differential equations, we will find that a technique which is appropriate for one differential equation may not be appropriate for another. Consequently, it is useful to develop terminology which allows us to describe the mathematical structure of a differential equation.   Linear\/Nonlinear Differential Equations  differential equations (linear)  differential equations (nonlinear)   A differential equation is linear if it can be written in the form where the coefficients and the function depend only on the independent variable , and is not identically zero.  Otherwise, the differential equation is said to be nonlinear .     When determining whether a differential equation is linear, we are interested in how the dependent variable and its derivatives appear in the equation.  In particular, a linear differential equation cannot contain uncancelled terms involving   Nonlinear powers of the dependent variable or its derivatives, such as or .    Products involving the dependent variable and its derivatives, such as or .    Nonlinear functions of the dependent variable or its derivatives, such as or .     However, the coefficients of the dependent variable and its derivatives may themselves be nonlinear functions of the independent variable.  Thus, the presence of an exponential, trigonometric, or polynomial expression in a differential equation does not necessarily imply that the differential equation is nonlinear.     Consider the differential equation Although the function is not a linear function of , the differential equation is linear because the dependent variable and its derivative appear linearly in the equation.  In the notation of , we have       The differential equation is also linear.  Although several of the coefficients are nonlinear functions of , each coefficient depends only on the independent variable. In particular, Consequently, the differential equation has the form of a linear differential equation.      Consider the differential equations and Although the equations appear similar, they have different mathematical structures.  The first equation is linear because is a function of the independent variable and serves as a coefficient of .  The second equation is nonlinear because the dependent variable appears as the input to the sine function.  Thus, it is important to distinguish between nonlinear functions of the independent variable and nonlinear expressions involving the dependent variable.      The differential equation is nonlinear because it contains a product of the dependent variable and its derivative.  On an interval on which is nonzero, we can rearrange the differential equation to obtain However, this does not make the differential equation linear. The dependent variable still appears nonlinearly in the equation.     A linear differential equation does not necessarily have linear functions as its solutions.  For example, the differential equation is linear, but its nonzero solutions are exponential functions of the form The term linear describes the mathematical structure of the differential equation, not the shape of the graphs of its solutions.    When classifying a differential equation, we may first need to rearrange or simplify the equation.  For example, the equation appears to contain a nonlinear term. However, subtracting from both sides gives which is a linear differential equation.  Consequently, we must consider the mathematical relationship described by the equation rather than simply the appearance of the equation.  We must also be careful that any algebraic operations used to rearrange a differential equation preserve the solutions under consideration. For example, dividing by an expression involving the dependent variable may require us to exclude certain values of that variable.    Order of a Differential Equation  differential equation (order)   The order of a differential equation is the order of the highest derivative of the dependent variable appearing in the equation after simplification.      Consider the differential equation Since the highest derivative appearing in the equation is the first derivative of , the equation is a first-order differential equation.  Similarly, the equation is a second-order differential equation, while the equation is a fourth-order differential equation.  Notice that a differential equation need not contain every derivative up to its highest-order derivative.      Consider the differential equation Although the equation contains powers of the dependent variable and its derivative, the highest derivative appearing in the equation is the first derivative.  Thus, the equation is a first-order, nonlinear differential equation.  In contrast, the differential equation is a second-order, nonlinear differential equation.     The order of a differential equation provides information about the kinds of relationships described by the equation.  For example, a first-order differential equation may describe a relationship between a quantity and its rate of change. A second-order differential equation may additionally describe how the rate of change of that quantity is itself changing.  Recall our example involving the motion of an object. If represents the position of the object, then represents its velocity, while represents its acceleration.  Thus, a second-order differential equation involving position can describe relationships involving the position, velocity, and acceleration of an object.    (Non)Homogeneous Differential Equation  differential equation (homogeneous)  differential equation (nonhomogeneous)  forcing term   Consider a linear differential equation written in the form   If for every in the interval under consideration, then the differential equation is said to be homogeneous .  Otherwise, the differential equation is said to be nonhomogeneous .  The function appearing on the right-hand side of the differential equation is frequently referred to as the forcing term .     Throughout this course, we will use the terms homogeneous and nonhomogeneous in the context of linear differential equations.  There are other uses of the term homogeneous in the study of differential equations, but those uses are distinct from the definition given here.     The differential equation is a third-order, linear, homogeneous differential equation.  However, the differential equation is a third-order, linear, nonhomogeneous differential equation.  Notice that the two differential equations have the same order and the same coefficients. The only difference is the presence of the forcing term in the second differential equation.      Consider the differential equation Although the right-hand side of the differential equation is zero, the equation is not homogeneous.  Rearranging the equation into the form given in , we obtain Thus, the forcing term is given by , and the equation is a first-order, linear, nonhomogeneous differential equation.  Consequently, we cannot determine whether a linear differential equation is homogeneous simply by checking whether one side of the equation is equal to zero.      Consider the differential equation If we think of as the position of an object, then the equation can be written as Thus, the acceleration of the object is determined entirely by its position.  Now consider the differential equation Rearranging gives In this case, the acceleration of the object is determined by both its position and an additional influence which varies with time.  The first equation is linear and homogeneous, while the second is linear and nonhomogeneous.  In Module SO, we will investigate how the presence of a forcing term influences the behavior of solutions to a differential equation.     Classifying a Differential Equation  When classifying a differential equation, we will generally be interested in answering the following questions:   What are the dependent and independent variables?    What is the highest-order derivative of the dependent variable appearing in the equation?    Can the equation be written in the form of a linear differential equation?    If the equation is linear, is the forcing term identically zero?     The answers to these questions allow us to determine the order of the differential equation, whether the differential equation is linear or nonlinear, and, when appropriate, whether the differential equation is homogeneous or nonhomogeneous.     The following table illustrates the classification of several differential equations that we have encountered.   Classification of Differential Equations    Differential Equation  Order  Linearity  Homogeneity     1  Linear  Nonhomogeneous     1  Linear  Homogeneous     1  Nonlinear  Not applicable     2  Linear  Homogeneous     2  Linear  Nonhomogeneous     2  Nonlinear  Not applicable     3  Linear  Homogeneous     4  Nonlinear  Not applicable       Now that we have established what it means for a differential equation to be linear and homogeneous, we can return to the principle of superposition.   Understanding the Principle of Superposition   Suppose that and are both solutions to the linear homogeneous differential equation on a common interval.  Since and are solutions, we know that and   Now consider the linear combination Since and are constants, we have Substituting into the differential equation gives Thus, is also a solution to the differential equation.  Notice that this argument depends on two important properties of the differential equation.   Since the differential equation is linear, we can separate the expression involving the linear combination into expressions involving the individual solutions.    Since the differential equation is homogeneous, each of those expressions is equal to zero.   Consequently, both linearity and homogeneity play important roles in the principle of superposition.     If the differential equation in the preceding example were instead nonhomogeneous, then we would have If and were both solutions to this differential equation, then the same argument would give where .  Thus, since the forcing term is not identically zero, the linear combination would satisfy the original nonhomogeneous differential equation precisely when .  This explains why, in one of our earlier examples, the average of two solutions to the differential equation was also a solution, while the sum of the two solutions was not.  In Module SO, we will further investigate the relationship between solutions to homogeneous and nonhomogeneous linear differential equations.     Determine the order and linearity status of each of the following differential equations. If the differential equation is linear, also determine whether it is homogeneous or nonhomogeneous.                                            For each differential equation, determine whether the principle of superposition guarantees that arbitrary linear combinations of solutions are also solutions.      Construct an example of each of the following kinds of differential equations:   A first-order, linear, homogeneous differential equation.    A first-order, linear, nonhomogeneous differential equation.    A first-order, nonlinear differential equation.    A second-order, linear, homogeneous differential equation with at least one nonconstant coefficient.    A third-order, nonlinear differential equation.     Explain how the mathematical structure of each equation satisfies the given description.     Understanding Differential Equations  Throughout this section, we have primarily been concerned with understanding differential equations and their solutions rather than developing techniques for determining those solutions.  The following ideas will provide a foundation for our subsequent study of differential equations:   A differential equation describes a relationship involving a function and its derivatives.    A solution is a function which satisfies that relationship throughout an interval.    A differential equation may have an entire family of solutions rather than a single solution.    Initial conditions provide additional information about the particular solution being sought.    The mathematical structure of a differential equation influences the mathematical properties of its solutions.      As we begin developing techniques for solving differential equations, we will frequently use the structure of a differential equation to determine which techniques are appropriate.  In the next section, we will begin investigating a technique for determining solutions to certain first-order differential equations. This technique will build upon familiar ideas from differential and integral calculus.   "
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
  "body": " (Ordinary\/Partial) Differential Equation  differential equation (ordinary)  differential equation (partial)   A differential equation is an equation involving one or more derivatives of an unknown function. The equation may also involve the function itself and its independent variables.  There are two kinds of differential equations that we will distinguish:   An ordinary differential equation (ODE) involves derivatives of an unknown function with respect to a single independent variable.    A partial differential equation (PDE) involves partial derivatives of an unknown function of multiple independent variables.     In this course, we will restrict our focus to ordinary differential equations.   "
},
{
  "id": "sec-ode-what-is-3",
  "level": "2",
  "url": "fo1.html#sec-ode-what-is-3",
  "type": "Example",
  "number": "1.1.2",
  "title": "",
  "body": "  An example of an ordinary differential equation is the familiar This equation asks the question: What functions have a derivative equal to ?  From our study of antiderivatives, we know that the functions satisfying this condition are given by where is an arbitrary constant. We can check that these functions satisfy the differential equation by differentiating: Thus, regardless of the value of , the derivative of is equal to .  Notice that the differential equation does not determine a single function. Rather, it determines an entire family of functions which share a particular mathematical property.   A family of functions satisfying .    In , vary the value of and observe how the graph of the function changes.  Although changing translates the graph vertically, it does not change the derivative of the function. In particular, at any fixed value of , every member of the family has the same slope.   "
},
{
  "id": "sec-ode-what-is-4",
  "level": "2",
  "url": "fo1.html#sec-ode-what-is-4",
  "type": "Remark",
  "number": "1.1.4",
  "title": "",
  "body": " Although we may not know the function described by a differential equation, the equation itself provides us with information about the function.  For example, the differential equation tells us that any solution must have a negative derivative when is negative, a derivative equal to zero when , and a positive derivative when is positive.  Consequently, even without explicitly determining a solution, we know that any solution defined on an open interval containing zero must decrease to the left of zero and increase to the right of zero. Such a solution must have a local minimum at .  Thus, there is a distinction between knowing an explicit formula for a function and knowing something about the behavior of that function. This distinction will be important throughout our study of differential equations.  "
},
{
  "id": "sec-ode-what-is-5",
  "level": "2",
  "url": "fo1.html#sec-ode-what-is-5",
  "type": "Example",
  "number": "1.1.5",
  "title": "",
  "body": "  Other examples of ordinary differential equations are  and   In each of these equations, the unknown quantity is a function. In the first and third equations, the dependent variable is and the independent variable is . In the second equation, the dependent variable is and the independent variable is .  The letters used to represent the dependent and independent variables do not determine the mathematical roles of those variables. We must identify those roles from the context of the equation.   "
},
{
  "id": "sec-ode-what-is-6",
  "level": "2",
  "url": "fo1.html#sec-ode-what-is-6",
  "type": "Remark",
  "number": "1.1.6",
  "title": "",
  "body": " We will use several different notations for derivatives throughout this course. For example, if is a function of , then and Similarly, we will use to denote the th derivative of with respect to .  When the independent variable represents time, we may also encounter the notation These notations represent the same mathematical operations, but different notations may be more convenient in different contexts.  "
},
{
  "id": "sec-ode-what-is-7",
  "level": "2",
  "url": "fo1.html#sec-ode-what-is-7",
  "type": "Example",
  "number": "1.1.7",
  "title": "",
  "body": "  Below are examples of partial differential equations.  The wave equation:   The heat equation:   In both equations, the unknown function depends on two independent variables. For example, in the heat equation, might represent the temperature at position and time along a thin metal rod.  The partial derivatives appearing in the equation describe how the temperature changes with respect to position and time. The equation establishes a relationship between these different kinds of change.   "
},
{
  "id": "sec-ode-what-is-8",
  "level": "2",
  "url": "fo1.html#sec-ode-what-is-8",
  "type": "Example",
  "number": "1.1.8",
  "title": "Describing Change with a Differential Equation.",
  "body": " Describing Change with a Differential Equation   Suppose that represents the size of a population at time , measured in years. Further, suppose that the population grows at a rate proportional to its current size.  Since represents the rate of change of the population, we can express this relationship mathematically as where is a positive constant of proportionality.  If , for example, then If the population is currently 1000, then the population is increasing at a rate of individuals per year.  If the population is instead 2000, then the population is increasing at a rate of individuals per year.  Notice that the rate of change of the population is not constant. Rather, the rate of change depends on the current size of the population.  The differential equation does not directly tell us the size of the population at any particular time. Instead, it establishes a relationship between the size of the population and the rate at which the population changes.   "
},
{
  "id": "sec-ode-what-is-9",
  "level": "2",
  "url": "fo1.html#sec-ode-what-is-9",
  "type": "Remark",
  "number": "1.1.9",
  "title": "",
  "body": " Many of the differential equations that we encounter throughout this course will arise from relationships between measurable quantities. For example,   The rate of change of a population may depend on the size of the population.    The rate at which an object cools may depend on the difference between the temperature of the object and the temperature of its surroundings.    The acceleration of an object attached to a spring may depend on the position and velocity of the object.   In each of these situations, we can use information about how quantities are related to their rates of change to construct a differential equation.  Once we have constructed a differential equation, we can investigate its solutions to learn about the behavior of the quantities being modeled.  "
},
{
  "id": "def-solution-to-de",
  "level": "2",
  "url": "fo1.html#def-solution-to-de",
  "type": "Definition",
  "number": "1.1.10",
  "title": "Solution to a Differential Equation.",
  "body": " Solution to a Differential Equation  differential equation (solution to)   A solution to a differential equation on an interval is a function which has the required derivatives and satisfies the differential equation at every point in .  In particular, if a differential equation is given by then a function is a solution on an interval if for every , with all expressions in the equation defined.   "
},
{
  "id": "sec-ode-solutions-to-4",
  "level": "2",
  "url": "fo1.html#sec-ode-solutions-to-4",
  "type": "Remark",
  "number": "1.1.11",
  "title": "",
  "body": " There is an important distinction between determining a solution to a differential equation and determining whether a given function is a solution to a differential equation.  To determine a solution, we must construct a function which satisfies the conditions imposed by the equation. To test a solution, however, we are already given a function and simply need to determine whether that function satisfies the equation.  Throughout this course, we will develop several techniques for determining solutions to differential equations. Regardless of the technique used to obtain a solution, however, we can always return to the definition of a solution to verify our result.  "
},
{
  "id": "sec-ode-solutions-to-6",
  "level": "2",
  "url": "fo1.html#sec-ode-solutions-to-6",
  "type": "Example",
  "number": "1.1.12",
  "title": "",
  "body": "  Determine whether the functions are solutions to the differential equation   For the first function, we have Substituting into the differential equation gives Since this equation is satisfied for every , we conclude that is a solution.  For the second function, we have Substituting into the differential equation gives This equation is not satisfied for any real value of . Thus, is not a solution to the differential equation.   "
},
{
  "id": "sec-ode-solutions-to-7",
  "level": "2",
  "url": "fo1.html#sec-ode-solutions-to-7",
  "type": "Example",
  "number": "1.1.13",
  "title": "",
  "body": "  Consider the differential equation Determine whether is a solution.  Differentiating the proposed solution gives Substituting into the differential equation gives This equation is satisfied when and when . However, it is not satisfied throughout any interval of positive length.  Consequently, is not a solution to the differential equation on any interval of positive length.   "
},
{
  "id": "sec-ode-solutions-to-8",
  "level": "2",
  "url": "fo1.html#sec-ode-solutions-to-8",
  "type": "Note",
  "number": "1.1.14",
  "title": "",
  "body": " A function is not necessarily a solution to a differential equation simply because the equation is satisfied at one or more particular values of the independent variable. The equation must be satisfied at every point in the interval on which the function is claimed to be a solution.  "
},
{
  "id": "sec-ode-solutions-to-9",
  "level": "2",
  "url": "fo1.html#sec-ode-solutions-to-9",
  "type": "Example",
  "number": "1.1.15",
  "title": "Testing a Solution Involving Higher-Order Derivatives.",
  "body": " Testing a Solution Involving Higher-Order Derivatives   Determine whether is a solution to the differential equation   Since the second derivative of the dependent variable appears in the differential equation, we must determine both the first and second derivatives of the proposed solution: Substituting into the differential equation gives Thus, is a solution on .  Similarly, we can show that is also a solution to the differential equation. Notice that these two solutions are different functions, but both satisfy the same relationship between the function and its second derivative.   "
},
{
  "id": "def-family-of-solutions",
  "level": "2",
  "url": "fo1.html#def-family-of-solutions",
  "type": "Definition",
  "number": "1.1.16",
  "title": "Family of Solutions.",
  "body": " Family of Solutions  differential equation (family of solutions)   A family of solutions to a differential equation is a collection of functions, each of which is a solution to the differential equation.  We will frequently describe such a collection of functions using one or more arbitrary constants. For example, represents a collection of functions obtained by assigning different values to the constants .  If every function in the collection is a solution to the differential equation for the allowed values of the constants, then the collection is a family of solutions.   "
},
{
  "id": "exponential-growth-intro",
  "level": "2",
  "url": "fo1.html#exponential-growth-intro",
  "type": "Example",
  "number": "1.1.17",
  "title": "Exponential Growth.",
  "body": " Exponential Growth   Consider the differential equation where is a fixed constant.  We claim that the family of functions is a family of solutions to the differential equation.  Differentiating, we obtain Since this relationship is satisfied regardless of the value of , every member of the family is a solution to the differential equation.  Notice that the constants and play different roles. The value of is specified by the differential equation, while the value of distinguishes different solutions to that differential equation.  Further, since the constant represents the value of the dependent variable when .   The mathematical roles of the constants and in the family .    In , first vary the value of while keeping fixed. Notice that changing changes the initial value of the solution but does not change the differential equation.  Next, keep fixed and vary the value of . Notice that changing changes the relationship between the function and its derivative.  When is positive, the sign of determines the behavior of the solution:   If is positive, then the function exhibits exponential growth.    If is negative, then the function exhibits exponential decay.    If , then the function is constant.     What happens when ? Notice that the zero function is a solution regardless of the value of .  This differential equation is one of the simplest mathematical models of growth and decay. Although few populations can grow exponentially indefinitely due to constraints in their environments, this equation provides a foundation for constructing more realistic mathematical models.   "
},
{
  "id": "sec-ode-solutions-to-12",
  "level": "2",
  "url": "fo1.html#sec-ode-solutions-to-12",
  "type": "Remark",
  "number": "1.1.19",
  "title": "",
  "body": " We must distinguish between a parameter appearing in a differential equation and an arbitrary constant appearing in a family of solutions.  Changing a parameter in a differential equation may change the relationship that its solutions must satisfy. Changing an arbitrary constant in a family of solutions selects a different function satisfying the same relationship.  "
},
{
  "id": "sec-ode-solutions-to-13",
  "level": "2",
  "url": "fo1.html#sec-ode-solutions-to-13",
  "type": "Example",
  "number": "1.1.20",
  "title": "Determining Parameters in a Proposed Solution.",
  "body": " Determining Parameters in a Proposed Solution   For which values of is the function a solution to the differential equation   Differentiating the proposed solution gives Substituting into the differential equation, we obtain Since for every real value of , we must have Thus, or . Consequently, the functions are both solutions to the differential equation.  Notice that we were able to use an algebraic equation to determine which members of a proposed family of functions satisfy a differential equation.  We will make use of this observation when we develop techniques for solving higher-order differential equations in Module SO.   "
},
{
  "id": "sec-ode-solutions-to-14",
  "level": "2",
  "url": "fo1.html#sec-ode-solutions-to-14",
  "type": "Example",
  "number": "1.1.21",
  "title": "Intervals of Validity.",
  "body": " Intervals of Validity   Consider the differential equation and the proposed solution Differentiating, we obtain Further, Thus, the proposed solution satisfies the differential equation whenever .  However, the function and its derivative are both undefined at . Consequently, we cannot say that is a solution on .   The expression describes solutions to on two separate intervals.    f(x)=-1\/x        I_1=(-\\infty,0)    I_2=(0,\\infty)           As illustrated in , the function has two separate branches. The branch to the left of zero is a solution on the interval , while the branch to the right of zero is a solution on the interval .  Notice that both branches are increasing. This is consistent with the differential equation, since is positive whenever .   "
},
{
  "id": "sec-ode-solutions-to-15",
  "level": "2",
  "url": "fo1.html#sec-ode-solutions-to-15",
  "type": "Remark",
  "number": "1.1.23",
  "title": "",
  "body": " When describing a solution to a differential equation, we are often interested not only in the function itself, but also in the interval on which the function is a solution.  An expression may satisfy the algebraic relationship described by a differential equation wherever it is defined, but this does not imply that the expression is a solution on every interval.  Further, the mathematical interval on which a solution is defined may differ from the interval on which the solution is meaningful in the context of an applied problem.  "
},
{
  "id": "def-general-particular-solution",
  "level": "2",
  "url": "fo1.html#def-general-particular-solution",
  "type": "Definition",
  "number": "1.1.24",
  "title": "General and Particular Solutions.",
  "body": " General and Particular Solutions  differential equation (general solution)  differential equation (particular solution)   A general solution to a differential equation on an interval is a description of all solutions to the differential equation on that interval.  A particular solution is an individual solution to the differential equation.  When a general solution is expressed as a family of functions involving arbitrary constants, we can obtain particular solutions by assigning specific values to those constants.   "
},
{
  "id": "sec-ode-solutions-to-17",
  "level": "2",
  "url": "fo1.html#sec-ode-solutions-to-17",
  "type": "Example",
  "number": "1.1.25",
  "title": "",
  "body": "  Consider again the differential equation We have already shown that the family is a family of solutions to the differential equation.  In fact, we know from our study of antiderivatives that any two antiderivatives of on an interval must differ by a constant. Thus, every solution to the differential equation on an interval must be of the form Consequently, this family is the general solution to the differential equation.  The functions  and are examples of particular solutions to the differential equation.   "
},
{
  "id": "sec-ode-solutions-to-18",
  "level": "2",
  "url": "fo1.html#sec-ode-solutions-to-18",
  "type": "Note",
  "number": "1.1.26",
  "title": "",
  "body": " Showing that a family of functions consists entirely of solutions to a differential equation does not, by itself, establish that the family is the general solution. To establish that a family is the general solution, we must also establish that every solution to the differential equation on the interval under consideration is represented by that family.  "
},
{
  "id": "sec-ode-solutions-to-19",
  "level": "2",
  "url": "fo1.html#sec-ode-solutions-to-19",
  "type": "Example",
  "number": "1.1.27",
  "title": "",
  "body": "  Consider the differential equation We claim that the family is a family of solutions.  Differentiating twice gives Substituting into the differential equation gives Thus, every member of the family is a solution to the differential equation.  However, notice that the function is also a solution to the differential equation, but there is no constant for which for every .  Consequently, although is a family of solutions, it is not the general solution to the differential equation on .   "
},
{
  "id": "def-initial-value-problem",
  "level": "2",
  "url": "fo1.html#def-initial-value-problem",
  "type": "Definition",
  "number": "1.1.28",
  "title": "Initial Conditions and Initial Value Problems.",
  "body": " Initial Conditions and Initial Value Problems  initial condition  initial value problem   An initial condition specifies the value of a solution or one of its derivatives at a particular value of the independent variable.  A differential equation together with one or more initial conditions specified at the same value of the independent variable is called an initial value problem (IVP).  A solution to an initial value problem must satisfy both the differential equation and all of the specified initial conditions.   "
},
{
  "id": "sec-ode-solutions-to-21",
  "level": "2",
  "url": "fo1.html#sec-ode-solutions-to-21",
  "type": "Example",
  "number": "1.1.29",
  "title": "",
  "body": "  Consider the initial value problem The general solution to the differential equation is given by To determine which member of the family satisfies the initial condition, we substitute into the general solution: Thus, the solution to the initial value problem is    An initial condition selects a member of the family of solutions to .    In , vary the coordinates of the point representing the initial condition .  Since the general solution is given by , the initial condition requires that Consequently, the solution to the initial value problem is given by   Can you identify two different initial conditions which select the same particular solution?  Notice that the differential equation describes a property shared by an entire family of functions. The initial condition provides additional information which allows us to distinguish a particular member of that family.   "
},
{
  "id": "sec-ode-solutions-to-22",
  "level": "2",
  "url": "fo1.html#sec-ode-solutions-to-22",
  "type": "Example",
  "number": "1.1.31",
  "title": "Initial Conditions and Exponential Growth.",
  "body": " Initial Conditions and Exponential Growth   Suppose that a population satisfies the differential equation From , we know that functions of the form are solutions to this differential equation.  Suppose that the initial size of the population is 500 individuals. Then our initial condition is Substituting into the family of solutions gives Thus, a solution to the initial value problem is   If the initial population were instead 1000 individuals, then the corresponding solution would be   Although the two populations have different sizes at any given time, they satisfy the same relationship between population size and rate of change. That relationship is described by the differential equation.   "
},
{
  "id": "sec-ode-solutions-to-23",
  "level": "2",
  "url": "fo1.html#sec-ode-solutions-to-23",
  "type": "Example",
  "number": "1.1.32",
  "title": "Motion of an Object in Free-Fall.",
  "body": " Motion of an Object in Free-Fall   Suppose that an object is falling under the influence of gravity. Neglecting air resistance and taking the upward direction to be positive, the acceleration of the object is given by where represents the position of the object and is the positive magnitude of the acceleration due to gravity.  Determine the position function knowing that the initial position of the object is 1000 meters above the ground and its initial velocity is meters per second.  Mathematically, we are interested in solving the initial value problem   You likely would have encountered this kind of problem when learning about antiderivatives. To determine the position function, we first integrate acceleration to determine velocity: Since , we have and hence   Next, we integrate velocity to determine position: Since , we have Consequently, the solution to the initial value problem is   To verify our solution, notice that Further, Thus, our solution satisfies both the differential equation and the two initial conditions.  Although the position function is mathematically defined for every real value of , our model is only physically meaningful for times between the beginning of the observation and the moment at which the object reaches the ground.   "
},
{
  "id": "sec-ode-solutions-to-24",
  "level": "2",
  "url": "fo1.html#sec-ode-solutions-to-24",
  "type": "Remark",
  "number": "1.1.33",
  "title": "",
  "body": " In the preceding example, integrating the acceleration function twice gives rise to two arbitrary constants: Notice that Thus, the arbitrary constants correspond to the initial position and initial velocity of the object.  Knowing the acceleration of the object does not uniquely determine its motion. Objects having the same acceleration may begin at different positions or with different velocities.  In many of the problems we will encounter throughout this course, a differential equation involving an th derivative will require appropriate initial conditions to determine a unique solution.  However, specifying initial conditions does not automatically guarantee that a solution exists or that the solution is unique.  "
},
{
  "id": "sec-ode-solutions-to-25",
  "level": "2",
  "url": "fo1.html#sec-ode-solutions-to-25",
  "type": "Checkpoint",
  "number": "1.1.34",
  "title": "",
  "body": "  Determine which of the following functions are solutions to the differential equation For each proposed solution, justify your conclusion.                             Use your results to propose a family of solutions to the differential equation.   "
},
{
  "id": "sec-ode-solutions-to-26",
  "level": "2",
  "url": "fo1.html#sec-ode-solutions-to-26",
  "type": "Checkpoint",
  "number": "1.1.35",
  "title": "",
  "body": "  Show that the family of functions is a family of solutions to the differential equation where is a fixed constant.  What is the mathematical role of the constant ? What is the mathematical role of the constant ?   "
},
{
  "id": "sec-ode-solutions-to-27",
  "level": "2",
  "url": "fo1.html#sec-ode-solutions-to-27",
  "type": "Checkpoint",
  "number": "1.1.36",
  "title": "",
  "body": "  Consider the differential equation Show that the families and are both families of solutions to the differential equation.  Now consider the family Is every member of this family also a solution to the differential equation?   "
},
{
  "id": "sec-ode-solutions-to-28",
  "level": "2",
  "url": "fo1.html#sec-ode-solutions-to-28",
  "type": "Checkpoint",
  "number": "1.1.37",
  "title": "",
  "body": "  Let  and Show that each of these functions is a solution to the differential equation on the interval .  What about the function   Can you identify another interval on which all four functions are solutions to the differential equation?   "
},
{
  "id": "def-linear-combination-functions",
  "level": "2",
  "url": "fo1.html#def-linear-combination-functions",
  "type": "Definition",
  "number": "1.1.38",
  "title": "Linear Combination of Functions.",
  "body": " Linear Combination of Functions  linear combination (functions)   Let be functions defined on a common interval and let be constants.  A function of the form is called a linear combination of the functions .   "
},
{
  "id": "sec-ode-solutions-to-31",
  "level": "2",
  "url": "fo1.html#sec-ode-solutions-to-31",
  "type": "Example",
  "number": "1.1.39",
  "title": "",
  "body": "  Consider the differential equation We can show that the functions are both solutions to the differential equation.  Now consider the linear combination Differentiating twice, we obtain Substituting into the differential equation gives Thus, every linear combination of and is also a solution to the differential equation.  Consequently, by identifying just two solutions to the differential equation, we have been able to construct an entire family of solutions.   "
},
{
  "id": "sec-ode-solutions-to-32",
  "level": "2",
  "url": "fo1.html#sec-ode-solutions-to-32",
  "type": "Example",
  "number": "1.1.40",
  "title": "",
  "body": "  Consider instead the differential equation We have already shown that the function is a solution on .  Is the function also a solution?  Differentiating gives However, Since on , we conclude that is not a solution to the differential equation.  Thus, multiplying a solution to a differential equation by a constant does not necessarily result in another solution.   "
},
{
  "id": "sec-ode-solutions-to-33",
  "level": "2",
  "url": "fo1.html#sec-ode-solutions-to-33",
  "type": "Example",
  "number": "1.1.41",
  "title": "",
  "body": "  Consider the differential equation The functions are both solutions to the differential equation.  However, their sum is given by Differentiating gives Thus, their sum is not a solution to the differential equation.  Interestingly, their average is given by which is a solution to the differential equation.  Thus, some linear combinations of solutions to this differential equation are themselves solutions, while others are not.   "
},
{
  "id": "thm-linear-combinations-odes-solution",
  "level": "2",
  "url": "fo1.html#thm-linear-combinations-odes-solution",
  "type": "Theorem",
  "number": "1.1.42",
  "title": "Principle of Superposition.",
  "body": " Principle of Superposition  principle of superposition   Let be solutions to the same linear homogeneous differential equation on a common interval . Then any linear combination is also a solution to the differential equation on , where are arbitrary constants.   "
},
{
  "id": "sec-ode-solutions-to-36",
  "level": "2",
  "url": "fo1.html#sec-ode-solutions-to-36",
  "type": "Remark",
  "number": "1.1.43",
  "title": "",
  "body": " The principle of superposition will be particularly useful when we begin solving higher-order differential equations in Module SO and systems of differential equations in Module SD.  Rather than attempting to determine an entire family of solutions at once, we will frequently determine several individual solutions and then construct a family of solutions by taking linear combinations of those individual solutions.  To understand when we can make use of the principle of superposition, we must first establish what it means for a differential equation to be linear and homogeneous.  "
},
{
  "id": "def-linear-nonlinear-odes",
  "level": "2",
  "url": "fo1.html#def-linear-nonlinear-odes",
  "type": "Definition",
  "number": "1.1.44",
  "title": "Linear\/Nonlinear Differential Equations.",
  "body": " Linear\/Nonlinear Differential Equations  differential equations (linear)  differential equations (nonlinear)   A differential equation is linear if it can be written in the form where the coefficients and the function depend only on the independent variable , and is not identically zero.  Otherwise, the differential equation is said to be nonlinear .   "
},
{
  "id": "sec-ode-classifying-5",
  "level": "2",
  "url": "fo1.html#sec-ode-classifying-5",
  "type": "Remark",
  "number": "1.1.45",
  "title": "",
  "body": " When determining whether a differential equation is linear, we are interested in how the dependent variable and its derivatives appear in the equation.  In particular, a linear differential equation cannot contain uncancelled terms involving   Nonlinear powers of the dependent variable or its derivatives, such as or .    Products involving the dependent variable and its derivatives, such as or .    Nonlinear functions of the dependent variable or its derivatives, such as or .     However, the coefficients of the dependent variable and its derivatives may themselves be nonlinear functions of the independent variable.  Thus, the presence of an exponential, trigonometric, or polynomial expression in a differential equation does not necessarily imply that the differential equation is nonlinear.  "
},
{
  "id": "sec-ode-classifying-6",
  "level": "2",
  "url": "fo1.html#sec-ode-classifying-6",
  "type": "Example",
  "number": "1.1.46",
  "title": "",
  "body": "  Consider the differential equation Although the function is not a linear function of , the differential equation is linear because the dependent variable and its derivative appear linearly in the equation.  In the notation of , we have    "
},
{
  "id": "sec-ode-classifying-7",
  "level": "2",
  "url": "fo1.html#sec-ode-classifying-7",
  "type": "Example",
  "number": "1.1.47",
  "title": "",
  "body": "  The differential equation is also linear.  Although several of the coefficients are nonlinear functions of , each coefficient depends only on the independent variable. In particular, Consequently, the differential equation has the form of a linear differential equation.   "
},
{
  "id": "sec-ode-classifying-8",
  "level": "2",
  "url": "fo1.html#sec-ode-classifying-8",
  "type": "Example",
  "number": "1.1.48",
  "title": "",
  "body": "  Consider the differential equations and Although the equations appear similar, they have different mathematical structures.  The first equation is linear because is a function of the independent variable and serves as a coefficient of .  The second equation is nonlinear because the dependent variable appears as the input to the sine function.  Thus, it is important to distinguish between nonlinear functions of the independent variable and nonlinear expressions involving the dependent variable.   "
},
{
  "id": "sec-ode-classifying-9",
  "level": "2",
  "url": "fo1.html#sec-ode-classifying-9",
  "type": "Example",
  "number": "1.1.49",
  "title": "",
  "body": "  The differential equation is nonlinear because it contains a product of the dependent variable and its derivative.  On an interval on which is nonzero, we can rearrange the differential equation to obtain However, this does not make the differential equation linear. The dependent variable still appears nonlinearly in the equation.   "
},
{
  "id": "sec-ode-classifying-10",
  "level": "2",
  "url": "fo1.html#sec-ode-classifying-10",
  "type": "Note",
  "number": "1.1.50",
  "title": "",
  "body": " A linear differential equation does not necessarily have linear functions as its solutions.  For example, the differential equation is linear, but its nonzero solutions are exponential functions of the form The term linear describes the mathematical structure of the differential equation, not the shape of the graphs of its solutions.  "
},
{
  "id": "sec-ode-classifying-11",
  "level": "2",
  "url": "fo1.html#sec-ode-classifying-11",
  "type": "Remark",
  "number": "1.1.51",
  "title": "",
  "body": " When classifying a differential equation, we may first need to rearrange or simplify the equation.  For example, the equation appears to contain a nonlinear term. However, subtracting from both sides gives which is a linear differential equation.  Consequently, we must consider the mathematical relationship described by the equation rather than simply the appearance of the equation.  We must also be careful that any algebraic operations used to rearrange a differential equation preserve the solutions under consideration. For example, dividing by an expression involving the dependent variable may require us to exclude certain values of that variable.  "
},
{
  "id": "def-order-ode",
  "level": "2",
  "url": "fo1.html#def-order-ode",
  "type": "Definition",
  "number": "1.1.52",
  "title": "Order of a Differential Equation.",
  "body": " Order of a Differential Equation  differential equation (order)   The order of a differential equation is the order of the highest derivative of the dependent variable appearing in the equation after simplification.   "
},
{
  "id": "sec-ode-classifying-13",
  "level": "2",
  "url": "fo1.html#sec-ode-classifying-13",
  "type": "Example",
  "number": "1.1.53",
  "title": "",
  "body": "  Consider the differential equation Since the highest derivative appearing in the equation is the first derivative of , the equation is a first-order differential equation.  Similarly, the equation is a second-order differential equation, while the equation is a fourth-order differential equation.  Notice that a differential equation need not contain every derivative up to its highest-order derivative.   "
},
{
  "id": "sec-ode-classifying-14",
  "level": "2",
  "url": "fo1.html#sec-ode-classifying-14",
  "type": "Example",
  "number": "1.1.54",
  "title": "",
  "body": "  Consider the differential equation Although the equation contains powers of the dependent variable and its derivative, the highest derivative appearing in the equation is the first derivative.  Thus, the equation is a first-order, nonlinear differential equation.  In contrast, the differential equation is a second-order, nonlinear differential equation.   "
},
{
  "id": "sec-ode-classifying-15",
  "level": "2",
  "url": "fo1.html#sec-ode-classifying-15",
  "type": "Remark",
  "number": "1.1.55",
  "title": "",
  "body": " The order of a differential equation provides information about the kinds of relationships described by the equation.  For example, a first-order differential equation may describe a relationship between a quantity and its rate of change. A second-order differential equation may additionally describe how the rate of change of that quantity is itself changing.  Recall our example involving the motion of an object. If represents the position of the object, then represents its velocity, while represents its acceleration.  Thus, a second-order differential equation involving position can describe relationships involving the position, velocity, and acceleration of an object.  "
},
{
  "id": "def-homogeneous-nonhomogeneous-ode",
  "level": "2",
  "url": "fo1.html#def-homogeneous-nonhomogeneous-ode",
  "type": "Definition",
  "number": "1.1.56",
  "title": "(Non)Homogeneous Differential Equation.",
  "body": " (Non)Homogeneous Differential Equation  differential equation (homogeneous)  differential equation (nonhomogeneous)  forcing term   Consider a linear differential equation written in the form   If for every in the interval under consideration, then the differential equation is said to be homogeneous .  Otherwise, the differential equation is said to be nonhomogeneous .  The function appearing on the right-hand side of the differential equation is frequently referred to as the forcing term .   "
},
{
  "id": "sec-ode-classifying-17",
  "level": "2",
  "url": "fo1.html#sec-ode-classifying-17",
  "type": "Note",
  "number": "1.1.57",
  "title": "",
  "body": " Throughout this course, we will use the terms homogeneous and nonhomogeneous in the context of linear differential equations.  There are other uses of the term homogeneous in the study of differential equations, but those uses are distinct from the definition given here.  "
},
{
  "id": "sec-ode-classifying-18",
  "level": "2",
  "url": "fo1.html#sec-ode-classifying-18",
  "type": "Example",
  "number": "1.1.58",
  "title": "",
  "body": "  The differential equation is a third-order, linear, homogeneous differential equation.  However, the differential equation is a third-order, linear, nonhomogeneous differential equation.  Notice that the two differential equations have the same order and the same coefficients. The only difference is the presence of the forcing term in the second differential equation.   "
},
{
  "id": "sec-ode-classifying-19",
  "level": "2",
  "url": "fo1.html#sec-ode-classifying-19",
  "type": "Example",
  "number": "1.1.59",
  "title": "",
  "body": "  Consider the differential equation Although the right-hand side of the differential equation is zero, the equation is not homogeneous.  Rearranging the equation into the form given in , we obtain Thus, the forcing term is given by , and the equation is a first-order, linear, nonhomogeneous differential equation.  Consequently, we cannot determine whether a linear differential equation is homogeneous simply by checking whether one side of the equation is equal to zero.   "
},
{
  "id": "sec-ode-classifying-20",
  "level": "2",
  "url": "fo1.html#sec-ode-classifying-20",
  "type": "Example",
  "number": "1.1.60",
  "title": "",
  "body": "  Consider the differential equation If we think of as the position of an object, then the equation can be written as Thus, the acceleration of the object is determined entirely by its position.  Now consider the differential equation Rearranging gives In this case, the acceleration of the object is determined by both its position and an additional influence which varies with time.  The first equation is linear and homogeneous, while the second is linear and nonhomogeneous.  In Module SO, we will investigate how the presence of a forcing term influences the behavior of solutions to a differential equation.   "
},
{
  "id": "sec-ode-classifying-22",
  "level": "2",
  "url": "fo1.html#sec-ode-classifying-22",
  "type": "Example",
  "number": "1.1.61",
  "title": "",
  "body": "  The following table illustrates the classification of several differential equations that we have encountered.   Classification of Differential Equations    Differential Equation  Order  Linearity  Homogeneity     1  Linear  Nonhomogeneous     1  Linear  Homogeneous     1  Nonlinear  Not applicable     2  Linear  Homogeneous     2  Linear  Nonhomogeneous     2  Nonlinear  Not applicable     3  Linear  Homogeneous     4  Nonlinear  Not applicable      "
},
{
  "id": "sec-ode-classifying-24",
  "level": "2",
  "url": "fo1.html#sec-ode-classifying-24",
  "type": "Example",
  "number": "1.1.63",
  "title": "Understanding the Principle of Superposition.",
  "body": " Understanding the Principle of Superposition   Suppose that and are both solutions to the linear homogeneous differential equation on a common interval.  Since and are solutions, we know that and   Now consider the linear combination Since and are constants, we have Substituting into the differential equation gives Thus, is also a solution to the differential equation.  Notice that this argument depends on two important properties of the differential equation.   Since the differential equation is linear, we can separate the expression involving the linear combination into expressions involving the individual solutions.    Since the differential equation is homogeneous, each of those expressions is equal to zero.   Consequently, both linearity and homogeneity play important roles in the principle of superposition.   "
},
{
  "id": "sec-ode-classifying-25",
  "level": "2",
  "url": "fo1.html#sec-ode-classifying-25",
  "type": "Remark",
  "number": "1.1.64",
  "title": "",
  "body": " If the differential equation in the preceding example were instead nonhomogeneous, then we would have If and were both solutions to this differential equation, then the same argument would give where .  Thus, since the forcing term is not identically zero, the linear combination would satisfy the original nonhomogeneous differential equation precisely when .  This explains why, in one of our earlier examples, the average of two solutions to the differential equation was also a solution, while the sum of the two solutions was not.  In Module SO, we will further investigate the relationship between solutions to homogeneous and nonhomogeneous linear differential equations.  "
},
{
  "id": "sec-ode-classifying-26",
  "level": "2",
  "url": "fo1.html#sec-ode-classifying-26",
  "type": "Checkpoint",
  "number": "1.1.65",
  "title": "",
  "body": "  Determine the order and linearity status of each of the following differential equations. If the differential equation is linear, also determine whether it is homogeneous or nonhomogeneous.                                            For each differential equation, determine whether the principle of superposition guarantees that arbitrary linear combinations of solutions are also solutions.   "
},
{
  "id": "sec-ode-classifying-27",
  "level": "2",
  "url": "fo1.html#sec-ode-classifying-27",
  "type": "Checkpoint",
  "number": "1.1.66",
  "title": "",
  "body": "  Construct an example of each of the following kinds of differential equations:   A first-order, linear, homogeneous differential equation.    A first-order, linear, nonhomogeneous differential equation.    A first-order, nonlinear differential equation.    A second-order, linear, homogeneous differential equation with at least one nonconstant coefficient.    A third-order, nonlinear differential equation.     Explain how the mathematical structure of each equation satisfies the given description.   "
},
{
  "id": "fo2",
  "level": "1",
  "url": "fo2.html",
  "type": "Section",
  "number": "1.2",
  "title": "FO2: Separation of Variables",
  "body": " FO2: Separation of Variables     I can determine when to use separation of variables to solve a first-order differential equation and appropriately apply the technique to find a solution.      In the preceding section, we established what it means for a function to be a solution to a differential equation. Although we developed a process for testing proposed solutions, we have not yet developed a systematic process for determining those solutions.  Consider again the differential equation From our study of integral calculus, we know that we can recover the function by determining an antiderivative of . Consequently,   However, many of the differential equations that we will encounter describe relationships in which the rate of change of a quantity depends on the quantity itself.  For example, consider the differential equation Unlike our previous differential equation, the expression on the right-hand side involves both the independent variable and the unknown function.  We cannot immediately determine an antiderivative of with respect to because we do not yet know how depends on .  Can we rearrange the differential equation in a way that allows us to make use of the integration techniques that we already know?  In this section, we will develop a technique called separation of variables which allows us to do precisely that for certain first-order differential equations.    Separation of Variables   Separable Differential Equation  separable differential equation  differential equation (separable)   A first-order differential equation is said to be separable if it can be written in the form where is a function of the independent variable and is a function of the dependent variable.  Wherever , we can equivalently write the differential equation in the form or, using differential notation,      Notice that the definition of a separable differential equation describes a particular mathematical relationship between the independent and dependent variables.  In particular, the derivative of the dependent variable must be expressible as a product of a function of the independent variable and a function of the dependent variable.  This multiplicative structure is what allows us to rearrange the equation so that expressions involving the dependent variable appear on one side of the equation and expressions involving the independent variable appear on the other.    Recognizing Separable Differential Equations   Consider the differential equation This differential equation is separable because we can identify the functions   Similarly, the differential equation is separable because we can write   In both equations, the expression describing the derivative can be written as a product of two functions, each depending on only one of the two variables.      Consider the differential equation Although the right-hand side of the differential equation is initially written as a sum, we can factor the expression to obtain Consequently, the differential equation is separable.  Notice that determining whether a differential equation is separable may require some algebraic manipulation of the equation.      Consider instead the differential equation Unlike the preceding examples, the expression cannot be written as a product of a function of and a function of on an open rectangle.  To understand why, suppose that Setting gives while setting gives Wherever these expressions are nonzero, dividing the second equation by the first gives   The expression on the right-hand side is constant with respect to , while the expression on the left-hand side varies with . Consequently, these expressions cannot be equal throughout an interval.  The same argument can be made using any two distinct values of . Thus, the differential equation is not separable.     Recall that in the preceding section we classified differential equations as linear or nonlinear. Separability provides another way of describing the mathematical structure of a differential equation.  Consider the following examples.   Linearity and Separability    Differential Equation  Linear?  Separable?     Yes  Yes     Yes  No     No  Yes     No  No     Notice that linearity and separability are distinct properties. A differential equation may have both properties, one of the properties, or neither of the properties.  As we develop additional techniques for solving differential equations, we will find that different techniques depend on different mathematical properties of the equations.     The differential equation is separable because we can write In this case, and .  Similarly, the differential equation is separable because we can write   Thus, a differential equation need not explicitly contain both variables in the expression describing its derivative in order to be separable.    Now that we have established what it means for a differential equation to be separable, we turn our attention to determining solutions to these equations.   Motivating Separation of Variables   Consider the differential equation Suppose for the moment that we are interested in solutions which are nonzero throughout an interval.  Dividing both sides of the differential equation by gives Recall from our study of differential calculus that This follows from the chain rule.  Consequently, our differential equation can be written as We can now make use of antiderivatives: Exponentiating both sides gives   Since is continuous and nonzero throughout the interval, it must be either positive throughout the interval or negative throughout the interval. Thus, Defining , we obtain the family   However, recall that we initially assumed that was nonzero. We must return to the original differential equation to determine whether the zero function is also a solution.  If , then Thus, the zero function is also a solution. We can incorporate this solution into our family by allowing .  Consequently, the general solution is      There are two important ideas illustrated by the preceding example.   We were able to use the chain rule to recognize an expression involving the unknown function and its derivative as the derivative of a composite function.    Dividing by an expression involving the dependent variable required us to exclude certain possible solutions during the process of integration. We subsequently needed to determine whether those excluded functions were solutions to the original differential equation.     Both ideas will be important when we solve other separable differential equations.    Why Separation of Variables Works  Suppose that we have a separable differential equation of the form On an interval where , we can write   Let be an antiderivative of . That is, By the chain rule, Consequently, the differential equation can be written as   Integrating with respect to gives where is an antiderivative of .  Using differential notation, we can express this same process more compactly as   Thus, separation of variables is fundamentally an application of the chain rule and the relationship between differentiation and integration.    When integrating both sides of a differential equation, we could initially introduce an arbitrary constant on each side: Rearranging gives Since the difference of two arbitrary constants is itself an arbitrary constant, we can write Consequently, it is sufficient to introduce a single arbitrary constant when integrating both sides of the equation.     Solve the differential equation First, notice that is a constant solution to the differential equation.  For nonzero solutions, we can separate the variables and integrate: Exponentiating both sides gives Absorbing the sign and the positive constant into a new arbitrary constant gives Allowing incorporates the constant solution that we identified before dividing by .  We can verify the resulting family by differentiating: Thus, every member of the family satisfies the original differential equation.     Solving an Initial Value Problem   Solve the initial value problem Since the initial condition is specified at , we will work on an interval contained in .  Dividing by and factoring gives Thus, the differential equation is separable.  The zero function is a solution to the differential equation, but it does not satisfy the initial condition.  Separating the variables and integrating gives Exponentiating and absorbing constants gives   We now make use of the initial condition: Consequently, the solution on is   Although this expression is defined for all real values of , our process involved dividing by . We must return to the original differential equation if we wish to determine whether the solution extends through .  In this particular example, direct substitution shows that the resulting function satisfies the original equation on all of .     Implicit and Explicit Solutions  differential equation (implicit solution)  differential equation (explicit solution)   An explicit solution to a differential equation expresses the dependent variable directly as a function of the independent variable.  An implicit solution describes a relationship between the dependent and independent variables which implicitly determines a solution function on an appropriate interval.     Implicit Solutions   Solve the differential equation Separating the variables and integrating gives   Although we have obtained a relationship between and , it is not particularly convenient to solve this equation explicitly for .  However, notice that the function is strictly increasing because Further, its range is all of . Consequently, for each value of and , the implicit relationship determines exactly one value of .  We can verify that this relationship defines a solution by differentiating implicitly with respect to : Thus, the implicit relationship describes a family of solutions to the original differential equation.      Suppose that we additionally require the solution to the preceding differential equation to satisfy the initial condition .  Substituting the initial condition into our implicit solution gives Consequently, the solution to the initial value problem is implicitly described by   Notice that we were able to make use of the initial condition without first solving explicitly for the dependent variable.     It is not always possible or convenient to express the solutions to a differential equation explicitly.  Obtaining an implicit relationship which determines a solution is a legitimate way of solving a differential equation.  However, we must be careful to identify which portions of an implicit relationship actually define differentiable functions satisfying the original differential equation.    Constant Solutions   Consider the differential equation Before dividing by an expression involving , we should determine when that expression is equal to zero.  Solving gives and .  Notice that the constant functions both satisfy the differential equation. In each case, the derivative of the function and the expression on the right-hand side are both equal to zero.  For solutions which avoid these values, we can separate the variables: Using partial fraction decomposition, we obtain Consequently,   Exponentiating and absorbing the sign into an arbitrary constant gives Solving for , we obtain   Notice that allowing in this expression recovers the constant solution .  However, there is no value of for which the resulting expression is identically zero. Consequently, the solutions are described by on intervals where the denominator is nonzero, together with the additional constant solution      In the preceding example, dividing by initially excluded two constant solutions.  Although one of those solutions could subsequently be incorporated into our resulting family, the other could not.  Consequently, we cannot assume that every solution excluded during separation of variables will automatically be recovered by assigning a particular value to an arbitrary constant.  In FO5, we will investigate the mathematical significance of constant solutions and their relationships to the behavior of other solutions.    Intervals of Validity   Consider the differential equation First, notice that is a constant solution.  For nonzero solutions, separation of variables gives Solving for and redefining the arbitrary constant gives   Notice that the resulting expression is undefined when . Consequently, for any particular value of , the expression describes solutions on the intervals    Changing the arbitrary constant changes the intervals of validity of solutions to .    In , vary the arbitrary constant . Notice that changing changes the location of the vertical asymptote.  Unlike the families of exponential functions that we previously encountered, different members of this family have different maximal intervals of validity.     Initial Conditions and Intervals of Validity   Solve the initial value problem From the preceding example, the nonzero solutions are given by Substituting the initial condition gives Consequently,   The resulting expression is undefined when . Consequently, the maximal intervals on which this expression describes solutions are   However, the initial condition is specified at . Thus, the maximal interval of validity for the solution to the initial value problem is   Notice that as approaches from the left, the solution increases without bound.  This behavior is sometimes referred to as finite-time blow-up . Although the differential equation is defined for every real value of , the particular solution cannot be extended beyond a finite value of the independent variable.     More generally, consider the initial value problem If , substituting the initial condition into the family of solutions gives Consequently, This expression also incorporates the zero solution when .  The maximal interval of validity depends on the initial condition:   If , the maximal interval is .    If , the maximal interval is .    If , the solution is defined on all of .     Thus, the initial condition influences not only the particular solution but also the interval on which that solution exists.    Solving a Separable Differential Equation  To solve a separable differential equation:   Rearrange the differential equation into the form , if possible.    Determine the values of for which and identify any corresponding constant solutions.    For solutions avoiding these values, separate the variables:     Integrate both sides of the equation to obtain an implicit relationship between the dependent and independent variables.    When possible and appropriate, solve explicitly for the dependent variable.    Account for any constant solutions excluded during separation of variables.    If an initial condition is provided, use it to determine the appropriate particular solution.    Determine an appropriate interval of validity and verify the solution when necessary.        For each of the following differential equations, determine whether the equation is separable. Justify your conclusions.                            For each separable differential equation, identify the functions and .  Although the fourth equation is not separable according to our definition, can you use techniques from integral calculus to determine its general solution?      Solve each of the following differential equations using separation of variables. Be sure to account for any constant solutions.                         Solve each of the following initial value problems. Determine the maximal interval of validity of each solution.    ,      ,      ,      ,      ,          Applications of Separation of Variables  We have now developed a technique for determining solutions to separable differential equations. We turn our attention to several situations in which these equations arise naturally.  In each of the following examples, we will begin by considering a relationship between a quantity and its rate of change. We will then express that relationship as a differential equation and use separation of variables to determine its solutions.  Our goal is not simply to obtain a formula. Rather, we are interested in understanding how the assumptions used to construct a differential equation influence the behavior of its solutions.   Exponential Growth\/Decay   Recall the exponential growth model introduced in .  Suppose that the rate of change of a population is proportional to its current size. If represents the population at time , then this relationship can be expressed as where is a constant of proportionality.  When , we can equivalently write this relationship as The expression on the left-hand side represents the rate of change of the population relative to its current size. It is often referred to as the per-capita growth rate .  Thus, the assumption underlying exponential growth is that the per-capita growth rate remains constant.  Separating the variables and integrating gives Consequently, The constant solution is incorporated by allowing .  If the initial population is given by , then Thus, the solution to the initial value problem is   For a positive initial population, the sign of determines the behavior of the solution:   If , the population increases.    If , the population decreases.    If , the population remains constant.        The constant in the exponential growth model has units of reciprocal time.  For example, if population is measured in individuals and time is measured in years, then has units of individuals per year. Since the units of are inverse years.  This is also consistent with the solution , since the exponent must be dimensionless.    Determining a Proportionality Constant   Suppose that a population initially consists of 200 individuals. After five years, the population consists of 300 individuals. Assuming that the population exhibits exponential growth, determine a function describing the population at time .  Our mathematical model is Consequently, We can use the additional information to determine the constant of proportionality: Thus,   Using properties of exponential functions, we can equivalently write This form of the solution makes it particularly clear that the population is multiplied by a factor of every five years.     Doubling Time and Half-Life   Suppose that a positive quantity exhibits exponential growth according to Let represent the amount of time required for the quantity to double.  Then Thus, the doubling time depends only on the constant of proportionality and not on the initial quantity.  Similarly, if a positive quantity exhibits exponential decay according to then the half-life satisfies   Notice that both doubling time and half-life describe the time required for a quantity to change by a particular multiplicative factor.      Suppose that the amount of a prescription drug in the body is modeled by exponential decay and has a half-life of 12.5 hours.  Determine the constant of proportionality in the differential equation   What proportion of the initial amount remains after 25 hours? After 37.5 hours?     Logistic Growth\/Decay   Although exponential growth provides a useful mathematical model for certain populations, it is not realistic for most populations over long periods of time.  Environmental constraints such as access to food, water, shelter, and other resources influence the ability of a population to continue growing.  Recall that the exponential growth model assumes that That is, the per-capita growth rate is independent of the size of the population.  We will modify this assumption by allowing the per-capita growth rate to depend on the current size of the population: Equivalently,   Suppose that there is a population size which the environment can sustain over long periods of time. We would like our function to have the following properties:   When is small relative to , should be close to one.    When , should be positive.    When , should be zero.    When , should be negative.     One of the simplest functions satisfying these properties is Consequently, our modified mathematical model is where .     Logistic Differential Equation  logistic differential equation  carrying capacity   A differential equation of the form where and , is called a logistic differential equation .  In the context of population modeling, the constant is called the carrying capacity of the environment.     Before solving the logistic differential equation, we can use the equation itself to obtain information about the behavior of its solutions.  Consider the sign of for different nonnegative values of .   Population Size and Rate of Change    Population Size  Sign of  Population Behavior     Zero  Constant solution     Positive  Increasing     Zero  Constant solution     Negative  Decreasing     Thus, the logistic differential equation describes a population which increases when its size is positive and below carrying capacity and decreases when its size is above carrying capacity.  Further, both and are constant solutions to the differential equation.    Solving the Logistic Differential Equation   Consider the logistic differential equation We have already identified the constant solutions and .  For solutions avoiding these values, we can separate the variables:   Using partial fraction decomposition, we obtain Consequently,   Exponentiating both sides and absorbing the sign into a nonzero constant gives Taking reciprocals and redefining the arbitrary constant gives Solving for , we obtain   Allowing incorporates the constant solution . However, the constant solution must be included separately.  Thus, the solutions are described by on intervals where the denominator is nonzero, together with the additional constant solution .     Initial Conditions and Logistic Growth   Suppose that the initial population is given by , where .  Substituting the initial condition into the family of solutions gives Consequently, Multiplying the numerator and denominator by gives the equivalent expression   Notice that this second expression also incorporates the constant solution when .   Solutions to the logistic differential equation for different initial populations and growth parameters.    In , vary the initial population while keeping the growth parameter fixed.  Notice that when the initial population is positive and below carrying capacity, the population increases toward carrying capacity. When the initial population is above carrying capacity, the population decreases toward carrying capacity.  When the initial population is exactly zero or exactly equal to carrying capacity, the population remains constant.  Now keep the initial population fixed and vary the growth parameter. What changes about the behavior of the population? What remains the same?     We can use our explicit solution to understand the long-term behavior of a population satisfying the logistic differential equation.  Since , we know that Consequently, for , Thus, every positive initial population approaches carrying capacity as time increases.  However, the population remains identically zero when the initial population is zero.  In FO5, we will develop techniques for determining this kind of long-term behavior directly from a differential equation, without first determining an explicit solution.    Comparing Exponential and Logistic Growth   Suppose that a population initially consists of 100 individuals. Consider the exponential model and the logistic model   The exponential model gives the solution The logistic model gives the solution   The following table compares the populations predicted by the two models.   Comparison of Population Models    Time  Exponential Model  Logistic Model    0  100  100    5  272  232    10  739  451    15  2009  691    20  5460  858     Initially, the two models exhibit somewhat similar behavior because the population is small relative to carrying capacity.  As the population increases, however, the environmental constraints incorporated into the logistic model become increasingly significant.  Consequently, although the two differential equations describe similar relationships for small populations, their solutions exhibit substantially different long-term behaviors.     Maximum Population Growth Rate   Consider again the logistic differential equation At what population size is the rate of population growth greatest?  Notice that the rate of change of the population can itself be considered a function of the population: This is a quadratic function with a negative leading coefficient.  Differentiating with respect to gives Setting this derivative equal to zero gives Further, Consequently, the rate of population growth is greatest when the population is equal to half of carrying capacity.  The maximum growth rate is   This result illustrates an important distinction between population size and population growth rate. The population is not growing most rapidly when it is largest.     Newton's Law of Cooling   Suppose that an object is placed in an environment having a constant ambient temperature.  If the object is warmer than its surroundings, we expect its temperature to decrease. If the object is cooler than its surroundings, we expect its temperature to increase.  Further, we might expect the temperature of the object to change more rapidly when there is a greater difference between the temperature of the object and the ambient temperature.  Let represent the temperature of the object at time , and let represent the constant ambient temperature.  We can express these assumptions mathematically by writing where is a constant of proportionality.  Notice that the differential equation exhibits the behavior we would expect:   If , then and the object cools.    If , then and the object warms.    If , then .        Newton's Law of Cooling  Newton's law of cooling    Newton's law of cooling states that the rate of change of the temperature of an object is proportional to the difference between the ambient temperature and the temperature of the object.  Mathematically, where and is the ambient temperature.     Solving Newton's Law of Cooling   Assuming that the ambient temperature is constant, the differential equation is separable.  First, notice that is a constant solution.  For solutions satisfying , separating the variables and integrating gives Exponentiating and absorbing the sign into an arbitrary constant gives Solving for and redefining the arbitrary constant gives   Notice that allowing incorporates the constant solution .  If the initial temperature is given by , then Consequently, the solution to the initial value problem is    Solutions to Newton's law of cooling for different initial temperatures and proportionality constants.    In , vary the initial temperature of the object while keeping the proportionality constant fixed.  Notice that objects initially warmer than the environment cool, while objects initially cooler than the environment warm.  In either case, the temperature of the object approaches the ambient temperature.  Now vary the constant of proportionality while keeping the initial temperature fixed. Notice that this changes how rapidly the temperature approaches the ambient temperature, but it does not change the limiting temperature.     There is an important relationship between Newton's law of cooling and the exponential decay model.  Let represent the signed difference between the temperature of the object and the ambient temperature: Since is constant, Consequently, Thus, the temperature difference satisfies an exponential decay equation.  Solving this differential equation gives Since , we obtain Rearranging gives which is precisely the solution that we obtained using separation of variables.  Consequently, Newton's law of cooling does not describe exponential decay of the temperature itself. Rather, it describes exponential decay of the difference between the temperature of the object and the ambient temperature.    Determining a Cooling Constant   Suppose that an object initially has a temperature of and is placed in an environment having an ambient temperature of .  After ten minutes, the temperature of the object is . Assuming that the object satisfies Newton's law of cooling, determine a function describing its temperature at time .  Our mathematical model is Consequently,   We use the additional temperature measurement to determine the constant of proportionality: Thus,   We can equivalently write the solution as Notice that the difference between the temperature of the object and the ambient temperature is halved every ten minutes.     Interpreting a Cooling Model   How long will it take the object in the preceding example to reach a temperature of ?  We are interested in determining the value of for which . Consequently, Thus, the object reaches a temperature of after approximately 28.1 minutes.  According to this mathematical model, how long will it take the object to reach a temperature of exactly ?  Notice that for every finite value of . Consequently, the temperature approaches the ambient temperature but never reaches it exactly in finite time according to this model.  This illustrates a distinction between the behavior predicted by a mathematical model and the precision with which we can observe a physical quantity.      Suppose that a cup of tea is initially at a temperature of and is placed in a room having an ambient temperature of .  After five minutes, the temperature of the tea is . Assume that the tea satisfies Newton's law of cooling.   Construct a differential equation describing the temperature of the tea.    Determine the constant of proportionality.    Determine a function describing the temperature of the tea at time .    How long will it take the tea to reach a temperature of ?    According to the model, will the temperature of the tea ever be less than the ambient temperature? Explain.        Notice that in the exponential growth, logistic growth, and Newton's law of cooling models, the rate of change of the dependent variable depends only on the value of the dependent variable.  Each of these equations has the form Such differential equations are necessarily separable because we can write   Differential equations having this particular structure will be the focus of our investigations in FO5.    Comparing Mathematical Models  The three mathematical models developed in this section illustrate how different assumptions about rates of change lead to different differential equations and different solution behaviors.   Comparison of Separable Models    Model  Differential Equation  Constant Solutions    Exponential   if    Logistic        Newton's Cooling       Although separation of variables provides a common technique for solving these differential equations, the mathematical meanings of the equations are different.  Understanding the relationship described by a differential equation is just as important as being able to determine its solutions.     Consider the following differential equations: Suppose that the initial condition for each differential equation is .  Before solving the differential equations:   Determine the initial rate of change of each solution.    Identify all constant solutions to each differential equation.    Predict the long-term behavior of each solution.     Now use separation of variables to determine the solution to each initial value problem.  Compare the resulting solutions with your predictions. Explain how the mathematical structure of each differential equation accounts for the behavior of its solution.     Understanding Separation of Variables  Throughout this section, we have developed separation of variables as a technique for recovering a function from information about its rate of change.  The following ideas are particularly important:   Separation of variables depends on the multiplicative structure of a differential equation.    The technique is justified by the chain rule and the relationship between differentiation and integration.    Dividing by expressions involving the dependent variable may exclude solutions.    Solutions may be described implicitly or explicitly.    Initial conditions can influence both the particular solution and its interval of validity.    Different relationships between quantities and their rates of change lead to different solution behaviors.      Separation of variables provides a powerful technique for solving certain first-order differential equations. However, recall that not every first-order differential equation is separable.  In the next section, we will investigate a different approach to solving differential equations. Rather than rearranging a differential equation to make use of familiar antiderivatives, we will transform the differential equation into an algebraic equation.   "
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
  "id": "fo2-3-7",
  "level": "2",
  "url": "fo2.html#fo2-3-7",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "separation of variables "
},
{
  "id": "def-separable-ode",
  "level": "2",
  "url": "fo2.html#def-separable-ode",
  "type": "Definition",
  "number": "1.2.1",
  "title": "Separable Differential Equation.",
  "body": " Separable Differential Equation  separable differential equation  differential equation (separable)   A first-order differential equation is said to be separable if it can be written in the form where is a function of the independent variable and is a function of the dependent variable.  Wherever , we can equivalently write the differential equation in the form or, using differential notation,    "
},
{
  "id": "sec-separation-of-variables-intro-3",
  "level": "2",
  "url": "fo2.html#sec-separation-of-variables-intro-3",
  "type": "Remark",
  "number": "1.2.2",
  "title": "",
  "body": " Notice that the definition of a separable differential equation describes a particular mathematical relationship between the independent and dependent variables.  In particular, the derivative of the dependent variable must be expressible as a product of a function of the independent variable and a function of the dependent variable.  This multiplicative structure is what allows us to rearrange the equation so that expressions involving the dependent variable appear on one side of the equation and expressions involving the independent variable appear on the other.  "
},
{
  "id": "sec-separation-of-variables-intro-4",
  "level": "2",
  "url": "fo2.html#sec-separation-of-variables-intro-4",
  "type": "Example",
  "number": "1.2.3",
  "title": "Recognizing Separable Differential Equations.",
  "body": " Recognizing Separable Differential Equations   Consider the differential equation This differential equation is separable because we can identify the functions   Similarly, the differential equation is separable because we can write   In both equations, the expression describing the derivative can be written as a product of two functions, each depending on only one of the two variables.   "
},
{
  "id": "sec-separation-of-variables-intro-5",
  "level": "2",
  "url": "fo2.html#sec-separation-of-variables-intro-5",
  "type": "Example",
  "number": "1.2.4",
  "title": "",
  "body": "  Consider the differential equation Although the right-hand side of the differential equation is initially written as a sum, we can factor the expression to obtain Consequently, the differential equation is separable.  Notice that determining whether a differential equation is separable may require some algebraic manipulation of the equation.   "
},
{
  "id": "sec-separation-of-variables-intro-6",
  "level": "2",
  "url": "fo2.html#sec-separation-of-variables-intro-6",
  "type": "Example",
  "number": "1.2.5",
  "title": "",
  "body": "  Consider instead the differential equation Unlike the preceding examples, the expression cannot be written as a product of a function of and a function of on an open rectangle.  To understand why, suppose that Setting gives while setting gives Wherever these expressions are nonzero, dividing the second equation by the first gives   The expression on the right-hand side is constant with respect to , while the expression on the left-hand side varies with . Consequently, these expressions cannot be equal throughout an interval.  The same argument can be made using any two distinct values of . Thus, the differential equation is not separable.   "
},
{
  "id": "sec-separation-of-variables-intro-7",
  "level": "2",
  "url": "fo2.html#sec-separation-of-variables-intro-7",
  "type": "Remark",
  "number": "1.2.6",
  "title": "",
  "body": " Recall that in the preceding section we classified differential equations as linear or nonlinear. Separability provides another way of describing the mathematical structure of a differential equation.  Consider the following examples.   Linearity and Separability    Differential Equation  Linear?  Separable?     Yes  Yes     Yes  No     No  Yes     No  No     Notice that linearity and separability are distinct properties. A differential equation may have both properties, one of the properties, or neither of the properties.  As we develop additional techniques for solving differential equations, we will find that different techniques depend on different mathematical properties of the equations.  "
},
{
  "id": "sec-separation-of-variables-intro-8",
  "level": "2",
  "url": "fo2.html#sec-separation-of-variables-intro-8",
  "type": "Example",
  "number": "1.2.8",
  "title": "",
  "body": "  The differential equation is separable because we can write In this case, and .  Similarly, the differential equation is separable because we can write   Thus, a differential equation need not explicitly contain both variables in the expression describing its derivative in order to be separable.   "
},
{
  "id": "sec-separation-of-variables-intro-10",
  "level": "2",
  "url": "fo2.html#sec-separation-of-variables-intro-10",
  "type": "Example",
  "number": "1.2.9",
  "title": "Motivating Separation of Variables.",
  "body": " Motivating Separation of Variables   Consider the differential equation Suppose for the moment that we are interested in solutions which are nonzero throughout an interval.  Dividing both sides of the differential equation by gives Recall from our study of differential calculus that This follows from the chain rule.  Consequently, our differential equation can be written as We can now make use of antiderivatives: Exponentiating both sides gives   Since is continuous and nonzero throughout the interval, it must be either positive throughout the interval or negative throughout the interval. Thus, Defining , we obtain the family   However, recall that we initially assumed that was nonzero. We must return to the original differential equation to determine whether the zero function is also a solution.  If , then Thus, the zero function is also a solution. We can incorporate this solution into our family by allowing .  Consequently, the general solution is    "
},
{
  "id": "sec-separation-of-variables-intro-11",
  "level": "2",
  "url": "fo2.html#sec-separation-of-variables-intro-11",
  "type": "Remark",
  "number": "1.2.10",
  "title": "",
  "body": " There are two important ideas illustrated by the preceding example.   We were able to use the chain rule to recognize an expression involving the unknown function and its derivative as the derivative of a composite function.    Dividing by an expression involving the dependent variable required us to exclude certain possible solutions during the process of integration. We subsequently needed to determine whether those excluded functions were solutions to the original differential equation.     Both ideas will be important when we solve other separable differential equations.  "
},
{
  "id": "sec-separation-of-variables-intro-13",
  "level": "2",
  "url": "fo2.html#sec-separation-of-variables-intro-13",
  "type": "Remark",
  "number": "1.2.11",
  "title": "",
  "body": " When integrating both sides of a differential equation, we could initially introduce an arbitrary constant on each side: Rearranging gives Since the difference of two arbitrary constants is itself an arbitrary constant, we can write Consequently, it is sufficient to introduce a single arbitrary constant when integrating both sides of the equation.  "
},
{
  "id": "sec-separation-of-variables-intro-14",
  "level": "2",
  "url": "fo2.html#sec-separation-of-variables-intro-14",
  "type": "Example",
  "number": "1.2.12",
  "title": "",
  "body": "  Solve the differential equation First, notice that is a constant solution to the differential equation.  For nonzero solutions, we can separate the variables and integrate: Exponentiating both sides gives Absorbing the sign and the positive constant into a new arbitrary constant gives Allowing incorporates the constant solution that we identified before dividing by .  We can verify the resulting family by differentiating: Thus, every member of the family satisfies the original differential equation.   "
},
{
  "id": "sec-separation-of-variables-intro-15",
  "level": "2",
  "url": "fo2.html#sec-separation-of-variables-intro-15",
  "type": "Example",
  "number": "1.2.13",
  "title": "Solving an Initial Value Problem.",
  "body": " Solving an Initial Value Problem   Solve the initial value problem Since the initial condition is specified at , we will work on an interval contained in .  Dividing by and factoring gives Thus, the differential equation is separable.  The zero function is a solution to the differential equation, but it does not satisfy the initial condition.  Separating the variables and integrating gives Exponentiating and absorbing constants gives   We now make use of the initial condition: Consequently, the solution on is   Although this expression is defined for all real values of , our process involved dividing by . We must return to the original differential equation if we wish to determine whether the solution extends through .  In this particular example, direct substitution shows that the resulting function satisfies the original equation on all of .   "
},
{
  "id": "def-implicit-explicit-solution",
  "level": "2",
  "url": "fo2.html#def-implicit-explicit-solution",
  "type": "Definition",
  "number": "1.2.14",
  "title": "Implicit and Explicit Solutions.",
  "body": " Implicit and Explicit Solutions  differential equation (implicit solution)  differential equation (explicit solution)   An explicit solution to a differential equation expresses the dependent variable directly as a function of the independent variable.  An implicit solution describes a relationship between the dependent and independent variables which implicitly determines a solution function on an appropriate interval.   "
},
{
  "id": "sec-separation-of-variables-intro-17",
  "level": "2",
  "url": "fo2.html#sec-separation-of-variables-intro-17",
  "type": "Example",
  "number": "1.2.15",
  "title": "Implicit Solutions.",
  "body": " Implicit Solutions   Solve the differential equation Separating the variables and integrating gives   Although we have obtained a relationship between and , it is not particularly convenient to solve this equation explicitly for .  However, notice that the function is strictly increasing because Further, its range is all of . Consequently, for each value of and , the implicit relationship determines exactly one value of .  We can verify that this relationship defines a solution by differentiating implicitly with respect to : Thus, the implicit relationship describes a family of solutions to the original differential equation.   "
},
{
  "id": "sec-separation-of-variables-intro-18",
  "level": "2",
  "url": "fo2.html#sec-separation-of-variables-intro-18",
  "type": "Example",
  "number": "1.2.16",
  "title": "",
  "body": "  Suppose that we additionally require the solution to the preceding differential equation to satisfy the initial condition .  Substituting the initial condition into our implicit solution gives Consequently, the solution to the initial value problem is implicitly described by   Notice that we were able to make use of the initial condition without first solving explicitly for the dependent variable.   "
},
{
  "id": "sec-separation-of-variables-intro-19",
  "level": "2",
  "url": "fo2.html#sec-separation-of-variables-intro-19",
  "type": "Note",
  "number": "1.2.17",
  "title": "",
  "body": " It is not always possible or convenient to express the solutions to a differential equation explicitly.  Obtaining an implicit relationship which determines a solution is a legitimate way of solving a differential equation.  However, we must be careful to identify which portions of an implicit relationship actually define differentiable functions satisfying the original differential equation.  "
},
{
  "id": "sec-separation-of-variables-intro-20",
  "level": "2",
  "url": "fo2.html#sec-separation-of-variables-intro-20",
  "type": "Example",
  "number": "1.2.18",
  "title": "Constant Solutions.",
  "body": " Constant Solutions   Consider the differential equation Before dividing by an expression involving , we should determine when that expression is equal to zero.  Solving gives and .  Notice that the constant functions both satisfy the differential equation. In each case, the derivative of the function and the expression on the right-hand side are both equal to zero.  For solutions which avoid these values, we can separate the variables: Using partial fraction decomposition, we obtain Consequently,   Exponentiating and absorbing the sign into an arbitrary constant gives Solving for , we obtain   Notice that allowing in this expression recovers the constant solution .  However, there is no value of for which the resulting expression is identically zero. Consequently, the solutions are described by on intervals where the denominator is nonzero, together with the additional constant solution    "
},
{
  "id": "sec-separation-of-variables-intro-21",
  "level": "2",
  "url": "fo2.html#sec-separation-of-variables-intro-21",
  "type": "Remark",
  "number": "1.2.19",
  "title": "",
  "body": " In the preceding example, dividing by initially excluded two constant solutions.  Although one of those solutions could subsequently be incorporated into our resulting family, the other could not.  Consequently, we cannot assume that every solution excluded during separation of variables will automatically be recovered by assigning a particular value to an arbitrary constant.  In FO5, we will investigate the mathematical significance of constant solutions and their relationships to the behavior of other solutions.  "
},
{
  "id": "sec-separation-of-variables-intro-22",
  "level": "2",
  "url": "fo2.html#sec-separation-of-variables-intro-22",
  "type": "Example",
  "number": "1.2.20",
  "title": "Intervals of Validity.",
  "body": " Intervals of Validity   Consider the differential equation First, notice that is a constant solution.  For nonzero solutions, separation of variables gives Solving for and redefining the arbitrary constant gives   Notice that the resulting expression is undefined when . Consequently, for any particular value of , the expression describes solutions on the intervals    Changing the arbitrary constant changes the intervals of validity of solutions to .    In , vary the arbitrary constant . Notice that changing changes the location of the vertical asymptote.  Unlike the families of exponential functions that we previously encountered, different members of this family have different maximal intervals of validity.   "
},
{
  "id": "sec-separation-of-variables-intro-23",
  "level": "2",
  "url": "fo2.html#sec-separation-of-variables-intro-23",
  "type": "Example",
  "number": "1.2.22",
  "title": "Initial Conditions and Intervals of Validity.",
  "body": " Initial Conditions and Intervals of Validity   Solve the initial value problem From the preceding example, the nonzero solutions are given by Substituting the initial condition gives Consequently,   The resulting expression is undefined when . Consequently, the maximal intervals on which this expression describes solutions are   However, the initial condition is specified at . Thus, the maximal interval of validity for the solution to the initial value problem is   Notice that as approaches from the left, the solution increases without bound.  This behavior is sometimes referred to as finite-time blow-up . Although the differential equation is defined for every real value of , the particular solution cannot be extended beyond a finite value of the independent variable.   "
},
{
  "id": "sec-separation-of-variables-intro-24",
  "level": "2",
  "url": "fo2.html#sec-separation-of-variables-intro-24",
  "type": "Remark",
  "number": "1.2.23",
  "title": "",
  "body": " More generally, consider the initial value problem If , substituting the initial condition into the family of solutions gives Consequently, This expression also incorporates the zero solution when .  The maximal interval of validity depends on the initial condition:   If , the maximal interval is .    If , the maximal interval is .    If , the solution is defined on all of .     Thus, the initial condition influences not only the particular solution but also the interval on which that solution exists.  "
},
{
  "id": "sec-separation-of-variables-intro-26",
  "level": "2",
  "url": "fo2.html#sec-separation-of-variables-intro-26",
  "type": "Checkpoint",
  "number": "1.2.24",
  "title": "",
  "body": "  For each of the following differential equations, determine whether the equation is separable. Justify your conclusions.                            For each separable differential equation, identify the functions and .  Although the fourth equation is not separable according to our definition, can you use techniques from integral calculus to determine its general solution?   "
},
{
  "id": "sec-separation-of-variables-intro-27",
  "level": "2",
  "url": "fo2.html#sec-separation-of-variables-intro-27",
  "type": "Checkpoint",
  "number": "1.2.25",
  "title": "",
  "body": "  Solve each of the following differential equations using separation of variables. Be sure to account for any constant solutions.                      "
},
{
  "id": "sec-separation-of-variables-intro-28",
  "level": "2",
  "url": "fo2.html#sec-separation-of-variables-intro-28",
  "type": "Checkpoint",
  "number": "1.2.26",
  "title": "",
  "body": "  Solve each of the following initial value problems. Determine the maximal interval of validity of each solution.    ,      ,      ,      ,      ,       "
},
{
  "id": "exponential-growth-proof",
  "level": "2",
  "url": "fo2.html#exponential-growth-proof",
  "type": "Example",
  "number": "1.2.27",
  "title": "Exponential Growth\/Decay.",
  "body": " Exponential Growth\/Decay   Recall the exponential growth model introduced in .  Suppose that the rate of change of a population is proportional to its current size. If represents the population at time , then this relationship can be expressed as where is a constant of proportionality.  When , we can equivalently write this relationship as The expression on the left-hand side represents the rate of change of the population relative to its current size. It is often referred to as the per-capita growth rate .  Thus, the assumption underlying exponential growth is that the per-capita growth rate remains constant.  Separating the variables and integrating gives Consequently, The constant solution is incorporated by allowing .  If the initial population is given by , then Thus, the solution to the initial value problem is   For a positive initial population, the sign of determines the behavior of the solution:   If , the population increases.    If , the population decreases.    If , the population remains constant.      "
},
{
  "id": "sec-separation-of-variables-applications-6",
  "level": "2",
  "url": "fo2.html#sec-separation-of-variables-applications-6",
  "type": "Remark",
  "number": "1.2.28",
  "title": "",
  "body": " The constant in the exponential growth model has units of reciprocal time.  For example, if population is measured in individuals and time is measured in years, then has units of individuals per year. Since the units of are inverse years.  This is also consistent with the solution , since the exponent must be dimensionless.  "
},
{
  "id": "sec-separation-of-variables-applications-7",
  "level": "2",
  "url": "fo2.html#sec-separation-of-variables-applications-7",
  "type": "Example",
  "number": "1.2.29",
  "title": "Determining a Proportionality Constant.",
  "body": " Determining a Proportionality Constant   Suppose that a population initially consists of 200 individuals. After five years, the population consists of 300 individuals. Assuming that the population exhibits exponential growth, determine a function describing the population at time .  Our mathematical model is Consequently, We can use the additional information to determine the constant of proportionality: Thus,   Using properties of exponential functions, we can equivalently write This form of the solution makes it particularly clear that the population is multiplied by a factor of every five years.   "
},
{
  "id": "sec-separation-of-variables-applications-8",
  "level": "2",
  "url": "fo2.html#sec-separation-of-variables-applications-8",
  "type": "Example",
  "number": "1.2.30",
  "title": "Doubling Time and Half-Life.",
  "body": " Doubling Time and Half-Life   Suppose that a positive quantity exhibits exponential growth according to Let represent the amount of time required for the quantity to double.  Then Thus, the doubling time depends only on the constant of proportionality and not on the initial quantity.  Similarly, if a positive quantity exhibits exponential decay according to then the half-life satisfies   Notice that both doubling time and half-life describe the time required for a quantity to change by a particular multiplicative factor.   "
},
{
  "id": "sec-separation-of-variables-applications-9",
  "level": "2",
  "url": "fo2.html#sec-separation-of-variables-applications-9",
  "type": "Checkpoint",
  "number": "1.2.31",
  "title": "",
  "body": "  Suppose that the amount of a prescription drug in the body is modeled by exponential decay and has a half-life of 12.5 hours.  Determine the constant of proportionality in the differential equation   What proportion of the initial amount remains after 25 hours? After 37.5 hours?   "
},
{
  "id": "logistic-growth",
  "level": "2",
  "url": "fo2.html#logistic-growth",
  "type": "Example",
  "number": "1.2.32",
  "title": "Logistic Growth\/Decay.",
  "body": " Logistic Growth\/Decay   Although exponential growth provides a useful mathematical model for certain populations, it is not realistic for most populations over long periods of time.  Environmental constraints such as access to food, water, shelter, and other resources influence the ability of a population to continue growing.  Recall that the exponential growth model assumes that That is, the per-capita growth rate is independent of the size of the population.  We will modify this assumption by allowing the per-capita growth rate to depend on the current size of the population: Equivalently,   Suppose that there is a population size which the environment can sustain over long periods of time. We would like our function to have the following properties:   When is small relative to , should be close to one.    When , should be positive.    When , should be zero.    When , should be negative.     One of the simplest functions satisfying these properties is Consequently, our modified mathematical model is where .   "
},
{
  "id": "def-logistic-equation",
  "level": "2",
  "url": "fo2.html#def-logistic-equation",
  "type": "Definition",
  "number": "1.2.33",
  "title": "Logistic Differential Equation.",
  "body": " Logistic Differential Equation  logistic differential equation  carrying capacity   A differential equation of the form where and , is called a logistic differential equation .  In the context of population modeling, the constant is called the carrying capacity of the environment.   "
},
{
  "id": "sec-separation-of-variables-applications-12",
  "level": "2",
  "url": "fo2.html#sec-separation-of-variables-applications-12",
  "type": "Remark",
  "number": "1.2.34",
  "title": "",
  "body": " Before solving the logistic differential equation, we can use the equation itself to obtain information about the behavior of its solutions.  Consider the sign of for different nonnegative values of .   Population Size and Rate of Change    Population Size  Sign of  Population Behavior     Zero  Constant solution     Positive  Increasing     Zero  Constant solution     Negative  Decreasing     Thus, the logistic differential equation describes a population which increases when its size is positive and below carrying capacity and decreases when its size is above carrying capacity.  Further, both and are constant solutions to the differential equation.  "
},
{
  "id": "sec-separation-of-variables-applications-13",
  "level": "2",
  "url": "fo2.html#sec-separation-of-variables-applications-13",
  "type": "Example",
  "number": "1.2.36",
  "title": "Solving the Logistic Differential Equation.",
  "body": " Solving the Logistic Differential Equation   Consider the logistic differential equation We have already identified the constant solutions and .  For solutions avoiding these values, we can separate the variables:   Using partial fraction decomposition, we obtain Consequently,   Exponentiating both sides and absorbing the sign into a nonzero constant gives Taking reciprocals and redefining the arbitrary constant gives Solving for , we obtain   Allowing incorporates the constant solution . However, the constant solution must be included separately.  Thus, the solutions are described by on intervals where the denominator is nonzero, together with the additional constant solution .   "
},
{
  "id": "sec-separation-of-variables-applications-14",
  "level": "2",
  "url": "fo2.html#sec-separation-of-variables-applications-14",
  "type": "Example",
  "number": "1.2.37",
  "title": "Initial Conditions and Logistic Growth.",
  "body": " Initial Conditions and Logistic Growth   Suppose that the initial population is given by , where .  Substituting the initial condition into the family of solutions gives Consequently, Multiplying the numerator and denominator by gives the equivalent expression   Notice that this second expression also incorporates the constant solution when .   Solutions to the logistic differential equation for different initial populations and growth parameters.    In , vary the initial population while keeping the growth parameter fixed.  Notice that when the initial population is positive and below carrying capacity, the population increases toward carrying capacity. When the initial population is above carrying capacity, the population decreases toward carrying capacity.  When the initial population is exactly zero or exactly equal to carrying capacity, the population remains constant.  Now keep the initial population fixed and vary the growth parameter. What changes about the behavior of the population? What remains the same?   "
},
{
  "id": "sec-separation-of-variables-applications-15",
  "level": "2",
  "url": "fo2.html#sec-separation-of-variables-applications-15",
  "type": "Remark",
  "number": "1.2.39",
  "title": "",
  "body": " We can use our explicit solution to understand the long-term behavior of a population satisfying the logistic differential equation.  Since , we know that Consequently, for , Thus, every positive initial population approaches carrying capacity as time increases.  However, the population remains identically zero when the initial population is zero.  In FO5, we will develop techniques for determining this kind of long-term behavior directly from a differential equation, without first determining an explicit solution.  "
},
{
  "id": "sec-separation-of-variables-applications-16",
  "level": "2",
  "url": "fo2.html#sec-separation-of-variables-applications-16",
  "type": "Example",
  "number": "1.2.40",
  "title": "Comparing Exponential and Logistic Growth.",
  "body": " Comparing Exponential and Logistic Growth   Suppose that a population initially consists of 100 individuals. Consider the exponential model and the logistic model   The exponential model gives the solution The logistic model gives the solution   The following table compares the populations predicted by the two models.   Comparison of Population Models    Time  Exponential Model  Logistic Model    0  100  100    5  272  232    10  739  451    15  2009  691    20  5460  858     Initially, the two models exhibit somewhat similar behavior because the population is small relative to carrying capacity.  As the population increases, however, the environmental constraints incorporated into the logistic model become increasingly significant.  Consequently, although the two differential equations describe similar relationships for small populations, their solutions exhibit substantially different long-term behaviors.   "
},
{
  "id": "sec-separation-of-variables-applications-17",
  "level": "2",
  "url": "fo2.html#sec-separation-of-variables-applications-17",
  "type": "Example",
  "number": "1.2.42",
  "title": "Maximum Population Growth Rate.",
  "body": " Maximum Population Growth Rate   Consider again the logistic differential equation At what population size is the rate of population growth greatest?  Notice that the rate of change of the population can itself be considered a function of the population: This is a quadratic function with a negative leading coefficient.  Differentiating with respect to gives Setting this derivative equal to zero gives Further, Consequently, the rate of population growth is greatest when the population is equal to half of carrying capacity.  The maximum growth rate is   This result illustrates an important distinction between population size and population growth rate. The population is not growing most rapidly when it is largest.   "
},
{
  "id": "newtons-law-cooling",
  "level": "2",
  "url": "fo2.html#newtons-law-cooling",
  "type": "Example",
  "number": "1.2.43",
  "title": "Newton’s Law of Cooling.",
  "body": " Newton's Law of Cooling   Suppose that an object is placed in an environment having a constant ambient temperature.  If the object is warmer than its surroundings, we expect its temperature to decrease. If the object is cooler than its surroundings, we expect its temperature to increase.  Further, we might expect the temperature of the object to change more rapidly when there is a greater difference between the temperature of the object and the ambient temperature.  Let represent the temperature of the object at time , and let represent the constant ambient temperature.  We can express these assumptions mathematically by writing where is a constant of proportionality.  Notice that the differential equation exhibits the behavior we would expect:   If , then and the object cools.    If , then and the object warms.    If , then .      "
},
{
  "id": "def-newtons-law-cooling",
  "level": "2",
  "url": "fo2.html#def-newtons-law-cooling",
  "type": "Definition",
  "number": "1.2.44",
  "title": "Newton’s Law of Cooling.",
  "body": " Newton's Law of Cooling  Newton's law of cooling    Newton's law of cooling states that the rate of change of the temperature of an object is proportional to the difference between the ambient temperature and the temperature of the object.  Mathematically, where and is the ambient temperature.   "
},
{
  "id": "sec-separation-of-variables-applications-20",
  "level": "2",
  "url": "fo2.html#sec-separation-of-variables-applications-20",
  "type": "Example",
  "number": "1.2.45",
  "title": "Solving Newton’s Law of Cooling.",
  "body": " Solving Newton's Law of Cooling   Assuming that the ambient temperature is constant, the differential equation is separable.  First, notice that is a constant solution.  For solutions satisfying , separating the variables and integrating gives Exponentiating and absorbing the sign into an arbitrary constant gives Solving for and redefining the arbitrary constant gives   Notice that allowing incorporates the constant solution .  If the initial temperature is given by , then Consequently, the solution to the initial value problem is    Solutions to Newton's law of cooling for different initial temperatures and proportionality constants.    In , vary the initial temperature of the object while keeping the proportionality constant fixed.  Notice that objects initially warmer than the environment cool, while objects initially cooler than the environment warm.  In either case, the temperature of the object approaches the ambient temperature.  Now vary the constant of proportionality while keeping the initial temperature fixed. Notice that this changes how rapidly the temperature approaches the ambient temperature, but it does not change the limiting temperature.   "
},
{
  "id": "sec-separation-of-variables-applications-21",
  "level": "2",
  "url": "fo2.html#sec-separation-of-variables-applications-21",
  "type": "Remark",
  "number": "1.2.47",
  "title": "",
  "body": " There is an important relationship between Newton's law of cooling and the exponential decay model.  Let represent the signed difference between the temperature of the object and the ambient temperature: Since is constant, Consequently, Thus, the temperature difference satisfies an exponential decay equation.  Solving this differential equation gives Since , we obtain Rearranging gives which is precisely the solution that we obtained using separation of variables.  Consequently, Newton's law of cooling does not describe exponential decay of the temperature itself. Rather, it describes exponential decay of the difference between the temperature of the object and the ambient temperature.  "
},
{
  "id": "sec-separation-of-variables-applications-22",
  "level": "2",
  "url": "fo2.html#sec-separation-of-variables-applications-22",
  "type": "Example",
  "number": "1.2.48",
  "title": "Determining a Cooling Constant.",
  "body": " Determining a Cooling Constant   Suppose that an object initially has a temperature of and is placed in an environment having an ambient temperature of .  After ten minutes, the temperature of the object is . Assuming that the object satisfies Newton's law of cooling, determine a function describing its temperature at time .  Our mathematical model is Consequently,   We use the additional temperature measurement to determine the constant of proportionality: Thus,   We can equivalently write the solution as Notice that the difference between the temperature of the object and the ambient temperature is halved every ten minutes.   "
},
{
  "id": "sec-separation-of-variables-applications-23",
  "level": "2",
  "url": "fo2.html#sec-separation-of-variables-applications-23",
  "type": "Example",
  "number": "1.2.49",
  "title": "Interpreting a Cooling Model.",
  "body": " Interpreting a Cooling Model   How long will it take the object in the preceding example to reach a temperature of ?  We are interested in determining the value of for which . Consequently, Thus, the object reaches a temperature of after approximately 28.1 minutes.  According to this mathematical model, how long will it take the object to reach a temperature of exactly ?  Notice that for every finite value of . Consequently, the temperature approaches the ambient temperature but never reaches it exactly in finite time according to this model.  This illustrates a distinction between the behavior predicted by a mathematical model and the precision with which we can observe a physical quantity.   "
},
{
  "id": "sec-separation-of-variables-applications-24",
  "level": "2",
  "url": "fo2.html#sec-separation-of-variables-applications-24",
  "type": "Checkpoint",
  "number": "1.2.50",
  "title": "",
  "body": "  Suppose that a cup of tea is initially at a temperature of and is placed in a room having an ambient temperature of .  After five minutes, the temperature of the tea is . Assume that the tea satisfies Newton's law of cooling.   Construct a differential equation describing the temperature of the tea.    Determine the constant of proportionality.    Determine a function describing the temperature of the tea at time .    How long will it take the tea to reach a temperature of ?    According to the model, will the temperature of the tea ever be less than the ambient temperature? Explain.      "
},
{
  "id": "sec-separation-of-variables-applications-25",
  "level": "2",
  "url": "fo2.html#sec-separation-of-variables-applications-25",
  "type": "Remark",
  "number": "1.2.51",
  "title": "",
  "body": " Notice that in the exponential growth, logistic growth, and Newton's law of cooling models, the rate of change of the dependent variable depends only on the value of the dependent variable.  Each of these equations has the form Such differential equations are necessarily separable because we can write   Differential equations having this particular structure will be the focus of our investigations in FO5.  "
},
{
  "id": "sec-separation-of-variables-applications-26-3",
  "level": "2",
  "url": "fo2.html#sec-separation-of-variables-applications-26-3",
  "type": "Table",
  "number": "1.2.52",
  "title": "Comparison of Separable Models",
  "body": " Comparison of Separable Models    Model  Differential Equation  Constant Solutions    Exponential   if    Logistic        Newton's Cooling      "
},
{
  "id": "sec-separation-of-variables-applications-27",
  "level": "2",
  "url": "fo2.html#sec-separation-of-variables-applications-27",
  "type": "Checkpoint",
  "number": "1.2.53",
  "title": "",
  "body": "  Consider the following differential equations: Suppose that the initial condition for each differential equation is .  Before solving the differential equations:   Determine the initial rate of change of each solution.    Identify all constant solutions to each differential equation.    Predict the long-term behavior of each solution.     Now use separation of variables to determine the solution to each initial value problem.  Compare the resulting solutions with your predictions. Explain how the mathematical structure of each differential equation accounts for the behavior of its solution.   "
},
{
  "id": "fo3",
  "level": "1",
  "url": "fo3.html",
  "type": "Section",
  "number": "1.3",
  "title": "FO3: The Laplace Transform (First-Order Equations)",
  "body": " FO3: The Laplace Transform (First-Order Equations)     I can use the Laplace transform to solve first-order, linear differential equations with or without forcing terms.      In the preceding section, we developed separation of variables as a technique for determining solutions to certain first-order differential equations. The technique allowed us to rearrange a differential equation in a way that made use of familiar integration techniques.  However, recall that not every first-order differential equation is separable. For example, consider the differential equation Rearranging gives This differential equation is separable because the expression on the right-hand side depends only on the dependent variable.  Consider instead the differential equation Rearranging gives Although this differential equation is linear, it is not separable. Consequently, we cannot use separation of variables to determine its solution.  Rather than attempting to develop another technique for rearranging differential equations, we will investigate a fundamentally different approach.  Throughout mathematics, we frequently change the representation of a mathematical object in order to simplify a problem involving that object. For example, recall that the logarithm allows us to transform multiplication into addition: for positive values of and .  The logarithm does not change the relationship between the quantities. Rather, it provides another way of representing that relationship in which a different mathematical operation can be used.  In this section, we will develop a transformation which allows us to represent functions in a different mathematical domain. In this new representation, differentiation becomes an algebraic operation.  Consequently, we will be able to transform certain differential equations into algebraic equations, solve the resulting algebraic equations, and transform our solutions back into functions of the original independent variable.    The Laplace Transform  We begin by considering what it means to transform a function.  Recall that a function assigns an output to each input in its domain. For example, the function assigns to each value of the square of that value.  A transformation of functions can be understood in a similar way. However, rather than assigning a number to another number, the transformation assigns a function to another function.  We will investigate a transformation called the Laplace transform , which assigns to a function a new function .   The Laplace Transform  Laplace transform   Let be a function defined for . The Laplace transform of is the function for those values of for which the improper integral converges.     Notice that the Laplace transform involves two independent variables, and .  For a fixed value of , the integral produces a number, provided that the integral converges.  By allowing to vary, we obtain a function whose inputs are values of and whose outputs are the corresponding values of the integral.  Thus, the Laplace transform takes a function of and produces a function of .  When the original independent variable represents time, we often refer to the original representation as the time domain and the transformed representation as the transform domain .  Throughout our initial study of the Laplace transform, we will consider real values of . More generally, the Laplace transform can be defined using complex values of .    Understanding the Exponential Weight   Consider the function Recall that the improper integral diverges.  However, the Laplace transform of this function involves the improper integral When , the expression approaches zero as increases.  Consequently, multiplying the original function by can produce an integrable function even when the original function is not integrable over the interval .  We can think of the expression as a weighting factor which, for positive values of , reduces the contributions of the original function at larger values of .  Larger positive values of produce more rapidly decreasing weights. Smaller positive values of produce more slowly decreasing weights.     Competing Rates of Growth and Decay   Consider the function Its Laplace transform involves the improper integral   The original function exhibits exponential growth. The weighting factor exhibits exponential decay when .  Whether the resulting improper integral converges depends on the relationship between these two exponential functions.   Investigating how the exponential weighting factor influences the convergence of the Laplace transform.    In , vary the value of and observe the behavior of the weighted function .  Notice that there are three distinct cases:   If , then and the weighted function exhibits exponential growth. The improper integral diverges.    If , then the weighted function is identically one. The improper integral diverges.    If , then and the weighted function exhibits exponential decay. The improper integral converges.     Thus, the Laplace transform of is defined for .     Exponential Order  exponential order   A function is said to be of exponential order if there exist constants , , and such that for all .     Informally, a function is of exponential order if its magnitude eventually grows no faster than some exponential function.  Many of the functions that we will encounter throughout this course are of exponential order, including polynomial, exponential, and trigonometric functions.  However, not every function is of exponential order. For example, the function eventually grows more rapidly than for every choice of and .    Existence of the Laplace Transform   Suppose that is piecewise continuous on every finite interval and is of exponential order, satisfying for all sufficiently large values of .  Then the Laplace transform of exists for .    Since is of exponential order, there exists some such that for all .  Consequently,   When , the improper integral converges. Consequently, by the comparison test for improper integrals, converges.  Further, since is piecewise continuous on , the integral exists.  Thus, converges absolutely whenever .     The conditions in are sufficient conditions for the existence of the Laplace transform. They are not necessary conditions.  In other words, there may be functions which do not satisfy these conditions but nevertheless have Laplace transforms.  Further, the theorem guarantees convergence for , but it does not imply that the transform necessarily diverges for every value of .    The Laplace Transform of a Constant Function   Determine the Laplace transform of the constant function Using the definition of the Laplace transform gives   When , we have Consequently,   In particular,      The Laplace Transform of an Exponential Function   Determine the Laplace transform of where is a constant.  Using the definition gives   When , the exponent approaches negative infinity as increases. Consequently,   Notice that the parameter describing the rate of exponential growth or decay in the time domain appears as a shift in the denominator of the transformed function.     The Laplace Transform of a Linear Function   Determine the Laplace transform of Using the definition gives   Recall the integration by parts formula Let Then Consequently,   When , exponential decay dominates linear growth, and Consequently,   Thus,      The preceding example illustrates how we can use integration by parts to relate the Laplace transform of one function to the Laplace transform of another function.  More generally, for a positive integer , integration by parts gives Repeatedly applying this relationship gives   Thus, the Laplace transform of a power function is a rational function of .    Inverse Laplace Transform  Laplace transform (inverse)   Suppose that the Laplace transform of a continuous function is given by The inverse Laplace transform of recovers the original function:      The Laplace transform of a continuous function of exponential order uniquely determines that function.  For piecewise continuous functions, changing the value of a function at an isolated point does not change its Laplace transform. Consequently, uniqueness in this more general setting is understood with an appropriate qualification at discontinuities.  For the continuous functions that we will primarily encounter in this section, we can interpret the inverse Laplace transform as a transformation which recovers the original function.    Interpreting the Inverse Transform   We previously established that Consequently,   For example, while   Notice that the sign appearing in the denominator of the transformed function allows us to distinguish between exponential growth and exponential decay in the original function.    Although we can compute Laplace transforms using the definition, repeatedly evaluating improper integrals would be inefficient.  Instead, we will make use of a table of commonly encountered Laplace transforms. The table can be read in either direction: from a function to its Laplace transform or from a transformed function to its inverse Laplace transform.   Table of Laplace Transforms (First)      Convergence                                                                  In , and are real constants, is a nonnegative integer, and . For the exponential shifting formula, we assume that exists for .  The convergence conditions in the table describe sufficient ranges of convergence. In special cases, such as when a function is identically zero, the transform may exist on a larger domain.    Determine the inverse Laplace transform of Using , we recognize that Since , we obtain       Use the definition of the Laplace transform to establish that Determine the values of for which the improper integral converges.      Use integration by parts and the fact that to establish that       Use to determine each of the following Laplace transforms.                            Determine each of the following inverse Laplace transforms.                                 Properties of the Laplace Transform  We have now established what the Laplace transform is and how we can compute the transforms of several commonly encountered functions.  However, the usefulness of the Laplace transform for solving differential equations depends on how it interacts with mathematical operations.  In particular, we are interested in how the Laplace transform interacts with linear combinations and differentiation.   The Laplace Transform Is Linear   Let and be functions having Laplace transforms and If , then wherever both transforms exist.    Using the definition of the Laplace transform and the linearity of integration gives      Recall that in we established what it means to form a linear combination of functions.  The preceding theorem establishes that the Laplace transform preserves linear combinations.  In other words, transforming a linear combination of functions produces the same result as transforming each function individually and then forming the corresponding linear combination.  This property will be particularly useful when transforming linear differential equations because such equations are constructed from linear combinations of an unknown function and its derivatives.     Determine the Laplace transform of Using the linearity of the Laplace transform gives      The Inverse Laplace Transform Is Linear   Suppose that and are Laplace transforms of the functions and , respectively. If , then     By the linearity of the Laplace transform, Consequently, taking the inverse Laplace transform gives       Determine the inverse Laplace transform of Using the linearity of the inverse Laplace transform, we obtain      Although the Laplace transform preserves linear combinations, it does not generally preserve products.  For example, consider We know that However, Consequently, in general.  In , we will investigate an operation involving two functions whose Laplace transform is the product of the transforms of the individual functions.    Exponential Shifting Property   Suppose that exists for . Then     Using the definition of the Laplace transform gives The integral converges whenever , or equivalently, whenever .      Determine the Laplace transform of Recall that Multiplication by corresponds to replacing by . Consequently,   Notice that multiplying a function by an exponential function in the time domain corresponds to a translation in the transform domain.      Determine the inverse Laplace transform of Since the exponential shifting property gives     We now turn our attention to the property of the Laplace transform which makes it especially useful for solving differential equations.  Suppose that we do not know a function , but we know something about its derivative. How is the Laplace transform of the derivative related to the Laplace transform of the original function?   The Laplace Transform of a Derivative   Suppose that is continuous on , that is piecewise continuous on every finite interval, and that both functions are of exponential order.  If then, for sufficiently large values of ,     Using the definition of the Laplace transform gives We can use integration by parts with Then Consequently,   Since is of exponential order, for sufficiently large values of , Consequently,      There are two particularly important ideas illustrated by .   Differentiation in the time domain corresponds to multiplication by in the transform domain, together with a correction involving the initial value.    The initial value of the function is incorporated directly into the transformed representation of its derivative.     Consequently, if we transform a differential equation, the derivatives appearing in the equation can be replaced by algebraic expressions involving the transformed function and its initial values.    Verifying the Derivative Property   Consider the function We know that Consequently, we can compute the Laplace transform of the derivative directly:   Alternatively, we know that Using the derivative property gives   Both approaches produce the same transformed function.     The Role of the Initial Value   Consider the two functions Notice that Consequently, the Laplace transforms of their derivatives must be equal.  However, the Laplace transforms of the original functions are different: and   Applying the derivative property to the first function gives Applying the derivative property to the second function gives   Notice that the correction involving the initial value accounts for the constant difference between the two functions.  Without this correction, multiplying the transformed functions by would incorrectly produce different transforms for their identical derivatives.      Suppose that Determine the Laplace transform of in two ways:   Differentiate the function and then take the Laplace transform.    Use the derivative property of the Laplace transform.     Verify that both approaches produce the same result.      Determine the Laplace transform of each of the following functions.                        Suppose that and Determine the Laplace transform of without first determining the function .  Then use the inverse Laplace transform to determine both and .      Solving First-Order Equations with the Laplace Transform  We have established that the Laplace transform is linear and that it transforms differentiation into an algebraic operation involving the transformed function and its initial value.  We will now use these properties to develop a technique for solving first-order, linear differential equations having constant coefficients.   Recovering a Function from Its Derivative   Consider the initial value problem From our study of integral calculus, we already know that the solution is We will now recover this same solution using the Laplace transform.  Taking the Laplace transform of both sides of the differential equation gives Using the derivative property and the table of Laplace transforms gives   Notice that the resulting equation no longer contains a derivative of an unknown function. Instead, it is an algebraic equation involving the transformed function .  Solving for gives Taking the inverse Laplace transform gives   Thus, we recover the same solution that we previously obtained using integration.     In the preceding example, we did not introduce an arbitrary constant and then determine its value using the initial condition.  Instead, the initial condition appeared immediately when we transformed the derivative of the unknown function.  Consequently, the transformed equation already incorporated the information provided by the initial condition.    Forcing Function  forcing function  forcing term   Consider a first-order, linear differential equation of the form where and are constants and .  The function is called the forcing function or forcing term .  When for every value of , the differential equation is homogeneous. Otherwise, the differential equation is nonhomogeneous.     In mathematical models, a forcing function often describes an external influence on the quantity represented by the dependent variable.  For example, consider the differential equation where represents the amount of a substance present at time .  The expression describes a rate of removal proportional to the current amount of the substance. The expression might describe the rate at which the substance is being introduced from an external source.  When the forcing function is zero, the behavior of the quantity is determined entirely by the removal process and the initial amount. When the forcing function is nonzero, the external source also contributes to the behavior of the quantity.    Solving a Homogeneous Differential Equation   Solve the initial value problem Taking the Laplace transform of both sides gives Using linearity and the derivative property gives Solving for the transformed function gives Taking the inverse Laplace transform gives   Recall that this initial value problem could also be solved using separation of variables. Both techniques produce the same solution.     Solving a Differential Equation with Constant Forcing   Solve the initial value problem Taking the Laplace transform gives Consequently,   Although we have determined the transformed function, it is not immediately clear how to determine its inverse Laplace transform.  We need to express the transformed function as a linear combination of expressions that we recognize from our table of Laplace transforms.  Using partial fraction decomposition, write Multiplying both sides by gives Setting gives so . Setting gives so .  Consequently, Taking the inverse Laplace transform gives   Notice that and The exponential term accounts for the difference between the initial value and the constant solution .     The preceding example illustrates the importance of algebra when using the Laplace transform to solve differential equations.  After transforming the differential equation, the principal mathematical challenge is often not solving the resulting equation for the transformed function.  Rather, the challenge is rewriting the transformed function in a form which allows us to recognize its inverse Laplace transform.  Consequently, techniques such as factoring, completing the square, and partial fraction decomposition will play an important role in our use of the Laplace transform.    Solving a Differential Equation with Exponential Forcing   Solve the initial value problem Taking the Laplace transform gives Consequently,   Using partial fraction decomposition, write Consequently, Setting gives so . Setting gives so .  Thus, Taking the inverse Laplace transform gives   Notice that the solution involves two exponential functions. The exponent is associated with the homogeneous differential equation while the exponent is associated with the forcing function.     Repeated Factors in the Transformed Equation   Consider the initial value problem This differential equation differs from the preceding example only in the exponential function appearing in the forcing term.  Taking the Laplace transform gives Consequently,   Unlike the preceding example, the denominator of the second term contains a repeated factor.  Recall that Consequently, taking the inverse Laplace transform gives   Notice that when the exponential function appearing in the forcing term is also a solution to the corresponding homogeneous equation, the resulting solution involves a product of a polynomial and an exponential function.  We will encounter this mathematical phenomenon again when investigating higher-order differential equations in Module SO.     Solving a Differential Equation with Polynomial Forcing   Solve the initial value problem Taking the Laplace transform gives Consequently,   Using partial fraction decomposition, write Multiplying by the common denominator gives Setting gives , while setting gives . Comparing coefficients of gives .  Consequently, Taking the inverse Laplace transform gives   Notice that the solution contains a polynomial component and an exponential component. The exponential component approaches zero as increases, while the polynomial component determines the long-term behavior of the solution.     Solving a Differential Equation with Sinusoidal Forcing   Suppose that we wish to solve the initial value problem Begin by taking the Laplace transform of the left-hand side: The transform of the right-hand side is given by Consequently, the transformed equation is   Solving for gives   The first term requires partial fraction decomposition. Since the denominator contains an irreducible quadratic factor, write Multiplying by the common denominator gives Expanding and collecting like terms gives Comparing coefficients gives the system Solving this system gives   Consequently,   We must now rewrite the transformed function so that each term corresponds to an expression appearing in our table of Laplace transforms.  In particular, notice that Consequently, Taking the inverse Laplace transform gives   Notice that the solution contains both an oscillatory component and an exponentially growing component. The oscillatory component is associated with the forcing function, while the exponential component is associated with the homogeneous differential equation.  Although the forcing function remains bounded, the solution itself does not remain bounded.    Having investigated several examples, we now consider the general structure of the transformed equation associated with a first-order, linear initial value problem.   Transforming a First-Order Initial Value Problem   Consider the initial value problem where and are constants and .  Suppose that the forcing function is continuous and of exponential order. If and then the transformed solution is given by     Taking the Laplace transform of both sides of the differential equation gives Using the derivative property gives Collecting the terms involving gives Consequently,      Solving a first-order initial value problem by changing its mathematical representation.         Initial Value Problem   ay'+by=f(t)    y(0)=y_0   Transformed Equation   (as+b)Y(s)    =F(s)+ay_0   Transformed Solution   Y(s)=\\frac{F(s)+ay_0}{as+b}   Solution   y(t)=\\mathcal{L}^{-1}\\{Y(s)\\}     \\mathcal{L}    Solve using  algebra    \\mathcal{L}^{-1}                 The preceding theorem provides a general relationship between a first-order initial value problem and its transformed solution.  As illustrated in , solving a differential equation using the Laplace transform involves moving between two mathematical representations.  In the time domain, the unknown function satisfies a differential equation. In the transform domain, the transformed function satisfies an algebraic equation.  After determining the transformed function using algebra, we recover the solution to the original differential equation using the inverse Laplace transform.    Solving First-Order ODEs with the Laplace Transform  To solve an initial value problem of the form where and are constants and :   Take the Laplace transform of both sides of the differential equation.    Use the linearity and derivative properties to express the transformed equation in terms of .    Incorporate the initial value using     Solve the resulting algebraic equation for .    Use algebra to rewrite as a linear combination of recognizable Laplace transforms.    Take the inverse Laplace transform to determine .    Verify that the resulting function satisfies both the differential equation and the initial condition.       The general transformed solution can be rewritten as   Notice that the first term depends on the initial condition but not on the forcing function. The second term depends on the forcing function but not on the initial condition.  Taking the inverse Laplace transform and using linearity gives   Thus, the solution can be understood as the sum of two contributions:   A contribution associated with the initial condition in the absence of forcing.    A contribution associated with the forcing function when the initial value is zero.     These contributions are sometimes referred to as the zero-input response and the zero-state response , respectively.    Initial Conditions and Forcing Contributions   Consider the family of initial value problems where is a constant.  Taking the Laplace transform gives Consequently, Using partial fraction decomposition, we obtain Taking the inverse Laplace transform gives   We can identify two distinct contributions to the solution: and The complete solution is given by    Investigating the contributions of the initial condition and the forcing function to the complete solution.    In , vary the initial value while keeping the forcing constant fixed.  Notice that changing the initial value changes the initial-condition contribution but does not change the forcing contribution.  Now vary the forcing constant while keeping the initial value fixed. Notice that changing the forcing constant changes the forcing contribution but does not change the initial-condition contribution.  Further, notice that Consequently,   Although the forcing function influences the subsequent behavior of the solution, the initial value is determined entirely by the initial condition.     We can also use the preceding example to investigate the long-term behavior of the solution.  Since we have and Consequently,   For this differential equation, the influence of the initial condition decreases over time, while the forcing function determines the limiting value of the solution.  However, this behavior is not exhibited by every linear differential equation. Recall the earlier example whose solution contained an exponentially growing component.  The distinction between the contributions of initial conditions and forcing functions will become increasingly important in our study of higher-order differential equations.    Comparing Solution Techniques   Consider the initial value problem We previously used the Laplace transform to determine the solution   However, the differential equation is also separable. Rearranging gives The constant solution does not satisfy the initial condition. For solutions avoiding this value, separation of variables gives Applying the initial condition gives so . Consequently,   Both techniques produce the same solution, but the mathematical processes are different.  Separation of variables involves rearranging the differential equation and integrating. The Laplace transform involves changing the representation of the differential equation and solving an algebraic equation.  Further, when using separation of variables, the initial condition is typically applied after determining a family of solutions. When using the Laplace transform, the initial condition is incorporated directly into the transformed equation.     Although the Laplace transform is a powerful technique, it is not necessarily the most efficient technique for every differential equation.  For a simple separable differential equation, separation of variables may require substantially less computation.  Further, although we have developed a technique for solving first-order, linear differential equations having constant coefficients, the same algebraic procedure does not immediately extend to equations having variable coefficients or nonlinear terms.  For example, transforming requires us to understand how the Laplace transform interacts with multiplication by the independent variable.  Similarly, transforming does not allow us to replace the transform of with the square of .  Consequently, choosing an appropriate solution technique requires understanding the mathematical structure of the differential equation.     Show that the solution to the initial value problem is given by Use the Laplace transform to determine the solution.      Use the Laplace transform to solve each of the following initial value problems.    ,      ,      ,      ,      ,      ,      ,      ,      ,      ,          Suppose that the Laplace transform of the solution to an initial value problem is given by Further, suppose that the differential equation has the form    Determine the function using the inverse Laplace transform.    Determine the initial value .    Determine the forcing function .    Verify that the resulting initial value problem has the given transformed solution.         Consider the two initial value problems and    Use the Laplace transform to determine both solutions.    Determine the function .    Show that satisfies the homogeneous differential equation     Explain why the forcing function does not appear in the differential equation satisfied by the difference of the two solutions.         Consider the initial value problem    Determine the transformed solution in terms of and .    Determine the contribution to the solution associated with the initial condition.    Determine the contribution to the solution associated with the forcing function.    Determine the limiting value of the solution as .    Determine the relationship between and for which the solution is constant.        Understanding the Laplace Transform  Throughout this section, we have developed the Laplace transform as a technique for changing the mathematical representation of a differential equation.  The following ideas are particularly important:   The Laplace transform assigns to a function of a new function of .    The exponential weighting factor influences whether the integral defining the transform converges.    The Laplace transform and inverse Laplace transform preserve linear combinations.    Differentiation in the time domain corresponds to an algebraic operation in the transform domain.    Initial conditions are incorporated directly into transformed differential equations.    Solutions to linear initial value problems can be understood in terms of contributions associated with initial conditions and forcing functions.    Algebraic techniques allow us to recover solution functions from their transformed representations.      We have now developed two distinct techniques for determining solutions to first-order differential equations. Separation of variables allows us to make use of integration, while the Laplace transform allows us to make use of algebra.  However, determining an explicit or implicit expression for a solution is not always possible or convenient. Further, in many situations, we may be more interested in the behavior of solutions than in their exact expressions.  In the next section, we will investigate how we can use the relationship described by a differential equation to understand the behavior of its solutions without explicitly determining those solutions.   "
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
  "id": "sec-laplace-transform-intro-5",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-intro-5",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Laplace transform "
},
{
  "id": "def-laplace-transform",
  "level": "2",
  "url": "fo3.html#def-laplace-transform",
  "type": "Definition",
  "number": "1.3.1",
  "title": "The Laplace Transform.",
  "body": " The Laplace Transform  Laplace transform   Let be a function defined for . The Laplace transform of is the function for those values of for which the improper integral converges.   "
},
{
  "id": "sec-laplace-transform-intro-7",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-intro-7",
  "type": "Remark",
  "number": "1.3.2",
  "title": "",
  "body": " Notice that the Laplace transform involves two independent variables, and .  For a fixed value of , the integral produces a number, provided that the integral converges.  By allowing to vary, we obtain a function whose inputs are values of and whose outputs are the corresponding values of the integral.  Thus, the Laplace transform takes a function of and produces a function of .  When the original independent variable represents time, we often refer to the original representation as the time domain and the transformed representation as the transform domain .  Throughout our initial study of the Laplace transform, we will consider real values of . More generally, the Laplace transform can be defined using complex values of .  "
},
{
  "id": "sec-laplace-transform-intro-8",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-intro-8",
  "type": "Example",
  "number": "1.3.3",
  "title": "Understanding the Exponential Weight.",
  "body": " Understanding the Exponential Weight   Consider the function Recall that the improper integral diverges.  However, the Laplace transform of this function involves the improper integral When , the expression approaches zero as increases.  Consequently, multiplying the original function by can produce an integrable function even when the original function is not integrable over the interval .  We can think of the expression as a weighting factor which, for positive values of , reduces the contributions of the original function at larger values of .  Larger positive values of produce more rapidly decreasing weights. Smaller positive values of produce more slowly decreasing weights.   "
},
{
  "id": "sec-laplace-transform-intro-9",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-intro-9",
  "type": "Example",
  "number": "1.3.4",
  "title": "Competing Rates of Growth and Decay.",
  "body": " Competing Rates of Growth and Decay   Consider the function Its Laplace transform involves the improper integral   The original function exhibits exponential growth. The weighting factor exhibits exponential decay when .  Whether the resulting improper integral converges depends on the relationship between these two exponential functions.   Investigating how the exponential weighting factor influences the convergence of the Laplace transform.    In , vary the value of and observe the behavior of the weighted function .  Notice that there are three distinct cases:   If , then and the weighted function exhibits exponential growth. The improper integral diverges.    If , then the weighted function is identically one. The improper integral diverges.    If , then and the weighted function exhibits exponential decay. The improper integral converges.     Thus, the Laplace transform of is defined for .   "
},
{
  "id": "def-exponential-order",
  "level": "2",
  "url": "fo3.html#def-exponential-order",
  "type": "Definition",
  "number": "1.3.6",
  "title": "Exponential Order.",
  "body": " Exponential Order  exponential order   A function is said to be of exponential order if there exist constants , , and such that for all .   "
},
{
  "id": "sec-laplace-transform-intro-11",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-intro-11",
  "type": "Remark",
  "number": "1.3.7",
  "title": "",
  "body": " Informally, a function is of exponential order if its magnitude eventually grows no faster than some exponential function.  Many of the functions that we will encounter throughout this course are of exponential order, including polynomial, exponential, and trigonometric functions.  However, not every function is of exponential order. For example, the function eventually grows more rapidly than for every choice of and .  "
},
{
  "id": "thm-laplace-transform-existence",
  "level": "2",
  "url": "fo3.html#thm-laplace-transform-existence",
  "type": "Theorem",
  "number": "1.3.8",
  "title": "Existence of the Laplace Transform.",
  "body": " Existence of the Laplace Transform   Suppose that is piecewise continuous on every finite interval and is of exponential order, satisfying for all sufficiently large values of .  Then the Laplace transform of exists for .    Since is of exponential order, there exists some such that for all .  Consequently,   When , the improper integral converges. Consequently, by the comparison test for improper integrals, converges.  Further, since is piecewise continuous on , the integral exists.  Thus, converges absolutely whenever .   "
},
{
  "id": "sec-laplace-transform-intro-13",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-intro-13",
  "type": "Remark",
  "number": "1.3.9",
  "title": "",
  "body": " The conditions in are sufficient conditions for the existence of the Laplace transform. They are not necessary conditions.  In other words, there may be functions which do not satisfy these conditions but nevertheless have Laplace transforms.  Further, the theorem guarantees convergence for , but it does not imply that the transform necessarily diverges for every value of .  "
},
{
  "id": "sec-laplace-transform-intro-14",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-intro-14",
  "type": "Example",
  "number": "1.3.10",
  "title": "The Laplace Transform of a Constant Function.",
  "body": " The Laplace Transform of a Constant Function   Determine the Laplace transform of the constant function Using the definition of the Laplace transform gives   When , we have Consequently,   In particular,    "
},
{
  "id": "sec-laplace-transform-intro-15",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-intro-15",
  "type": "Example",
  "number": "1.3.11",
  "title": "The Laplace Transform of an Exponential Function.",
  "body": " The Laplace Transform of an Exponential Function   Determine the Laplace transform of where is a constant.  Using the definition gives   When , the exponent approaches negative infinity as increases. Consequently,   Notice that the parameter describing the rate of exponential growth or decay in the time domain appears as a shift in the denominator of the transformed function.   "
},
{
  "id": "sec-laplace-transform-intro-16",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-intro-16",
  "type": "Example",
  "number": "1.3.12",
  "title": "The Laplace Transform of a Linear Function.",
  "body": " The Laplace Transform of a Linear Function   Determine the Laplace transform of Using the definition gives   Recall the integration by parts formula Let Then Consequently,   When , exponential decay dominates linear growth, and Consequently,   Thus,    "
},
{
  "id": "sec-laplace-transform-intro-17",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-intro-17",
  "type": "Remark",
  "number": "1.3.13",
  "title": "",
  "body": " The preceding example illustrates how we can use integration by parts to relate the Laplace transform of one function to the Laplace transform of another function.  More generally, for a positive integer , integration by parts gives Repeatedly applying this relationship gives   Thus, the Laplace transform of a power function is a rational function of .  "
},
{
  "id": "def-inverse-laplace-transform",
  "level": "2",
  "url": "fo3.html#def-inverse-laplace-transform",
  "type": "Definition",
  "number": "1.3.14",
  "title": "Inverse Laplace Transform.",
  "body": " Inverse Laplace Transform  Laplace transform (inverse)   Suppose that the Laplace transform of a continuous function is given by The inverse Laplace transform of recovers the original function:    "
},
{
  "id": "sec-laplace-transform-intro-19",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-intro-19",
  "type": "Remark",
  "number": "1.3.15",
  "title": "",
  "body": " The Laplace transform of a continuous function of exponential order uniquely determines that function.  For piecewise continuous functions, changing the value of a function at an isolated point does not change its Laplace transform. Consequently, uniqueness in this more general setting is understood with an appropriate qualification at discontinuities.  For the continuous functions that we will primarily encounter in this section, we can interpret the inverse Laplace transform as a transformation which recovers the original function.  "
},
{
  "id": "sec-laplace-transform-intro-20",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-intro-20",
  "type": "Example",
  "number": "1.3.16",
  "title": "Interpreting the Inverse Transform.",
  "body": " Interpreting the Inverse Transform   We previously established that Consequently,   For example, while   Notice that the sign appearing in the denominator of the transformed function allows us to distinguish between exponential growth and exponential decay in the original function.   "
},
{
  "id": "table-laplace-transforms-first",
  "level": "2",
  "url": "fo3.html#table-laplace-transforms-first",
  "type": "Table",
  "number": "1.3.17",
  "title": "Table of Laplace Transforms (First)",
  "body": " Table of Laplace Transforms (First)      Convergence                                                                 "
},
{
  "id": "sec-laplace-transform-intro-26",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-intro-26",
  "type": "Example",
  "number": "1.3.18",
  "title": "",
  "body": "  Determine the inverse Laplace transform of Using , we recognize that Since , we obtain    "
},
{
  "id": "sec-laplace-transform-intro-27",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-intro-27",
  "type": "Checkpoint",
  "number": "1.3.19",
  "title": "",
  "body": "  Use the definition of the Laplace transform to establish that Determine the values of for which the improper integral converges.   "
},
{
  "id": "sec-laplace-transform-intro-28",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-intro-28",
  "type": "Checkpoint",
  "number": "1.3.20",
  "title": "",
  "body": "  Use integration by parts and the fact that to establish that    "
},
{
  "id": "sec-laplace-transform-intro-29",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-intro-29",
  "type": "Checkpoint",
  "number": "1.3.21",
  "title": "",
  "body": "  Use to determine each of the following Laplace transforms.                         "
},
{
  "id": "sec-laplace-transform-intro-30",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-intro-30",
  "type": "Checkpoint",
  "number": "1.3.22",
  "title": "",
  "body": "  Determine each of the following inverse Laplace transforms.                              "
},
{
  "id": "thm-laplace-transform-linear",
  "level": "2",
  "url": "fo3.html#thm-laplace-transform-linear",
  "type": "Theorem",
  "number": "1.3.23",
  "title": "The Laplace Transform Is Linear.",
  "body": " The Laplace Transform Is Linear   Let and be functions having Laplace transforms and If , then wherever both transforms exist.    Using the definition of the Laplace transform and the linearity of integration gives    "
},
{
  "id": "sec-laplace-transform-properties-6",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-properties-6",
  "type": "Remark",
  "number": "1.3.24",
  "title": "",
  "body": " Recall that in we established what it means to form a linear combination of functions.  The preceding theorem establishes that the Laplace transform preserves linear combinations.  In other words, transforming a linear combination of functions produces the same result as transforming each function individually and then forming the corresponding linear combination.  This property will be particularly useful when transforming linear differential equations because such equations are constructed from linear combinations of an unknown function and its derivatives.  "
},
{
  "id": "sec-laplace-transform-properties-7",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-properties-7",
  "type": "Example",
  "number": "1.3.25",
  "title": "",
  "body": "  Determine the Laplace transform of Using the linearity of the Laplace transform gives    "
},
{
  "id": "thm-inverse-laplace-transform-linear",
  "level": "2",
  "url": "fo3.html#thm-inverse-laplace-transform-linear",
  "type": "Theorem",
  "number": "1.3.26",
  "title": "The Inverse Laplace Transform Is Linear.",
  "body": " The Inverse Laplace Transform Is Linear   Suppose that and are Laplace transforms of the functions and , respectively. If , then     By the linearity of the Laplace transform, Consequently, taking the inverse Laplace transform gives    "
},
{
  "id": "sec-laplace-transform-properties-9",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-properties-9",
  "type": "Example",
  "number": "1.3.27",
  "title": "",
  "body": "  Determine the inverse Laplace transform of Using the linearity of the inverse Laplace transform, we obtain    "
},
{
  "id": "sec-laplace-transform-properties-10",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-properties-10",
  "type": "Remark",
  "number": "1.3.28",
  "title": "",
  "body": " Although the Laplace transform preserves linear combinations, it does not generally preserve products.  For example, consider We know that However, Consequently, in general.  In , we will investigate an operation involving two functions whose Laplace transform is the product of the transforms of the individual functions.  "
},
{
  "id": "thm-laplace-transform-exponential-shift",
  "level": "2",
  "url": "fo3.html#thm-laplace-transform-exponential-shift",
  "type": "Theorem",
  "number": "1.3.29",
  "title": "Exponential Shifting Property.",
  "body": " Exponential Shifting Property   Suppose that exists for . Then     Using the definition of the Laplace transform gives The integral converges whenever , or equivalently, whenever .   "
},
{
  "id": "sec-laplace-transform-properties-12",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-properties-12",
  "type": "Example",
  "number": "1.3.30",
  "title": "",
  "body": "  Determine the Laplace transform of Recall that Multiplication by corresponds to replacing by . Consequently,   Notice that multiplying a function by an exponential function in the time domain corresponds to a translation in the transform domain.   "
},
{
  "id": "sec-laplace-transform-properties-13",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-properties-13",
  "type": "Example",
  "number": "1.3.31",
  "title": "",
  "body": "  Determine the inverse Laplace transform of Since the exponential shifting property gives    "
},
{
  "id": "thm-laplace-transform-first-derivative",
  "level": "2",
  "url": "fo3.html#thm-laplace-transform-first-derivative",
  "type": "Theorem",
  "number": "1.3.32",
  "title": "The Laplace Transform of a Derivative.",
  "body": " The Laplace Transform of a Derivative   Suppose that is continuous on , that is piecewise continuous on every finite interval, and that both functions are of exponential order.  If then, for sufficiently large values of ,     Using the definition of the Laplace transform gives We can use integration by parts with Then Consequently,   Since is of exponential order, for sufficiently large values of , Consequently,    "
},
{
  "id": "sec-laplace-transform-properties-17",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-properties-17",
  "type": "Remark",
  "number": "1.3.33",
  "title": "",
  "body": " There are two particularly important ideas illustrated by .   Differentiation in the time domain corresponds to multiplication by in the transform domain, together with a correction involving the initial value.    The initial value of the function is incorporated directly into the transformed representation of its derivative.     Consequently, if we transform a differential equation, the derivatives appearing in the equation can be replaced by algebraic expressions involving the transformed function and its initial values.  "
},
{
  "id": "sec-laplace-transform-properties-18",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-properties-18",
  "type": "Example",
  "number": "1.3.34",
  "title": "Verifying the Derivative Property.",
  "body": " Verifying the Derivative Property   Consider the function We know that Consequently, we can compute the Laplace transform of the derivative directly:   Alternatively, we know that Using the derivative property gives   Both approaches produce the same transformed function.   "
},
{
  "id": "sec-laplace-transform-properties-19",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-properties-19",
  "type": "Example",
  "number": "1.3.35",
  "title": "The Role of the Initial Value.",
  "body": " The Role of the Initial Value   Consider the two functions Notice that Consequently, the Laplace transforms of their derivatives must be equal.  However, the Laplace transforms of the original functions are different: and   Applying the derivative property to the first function gives Applying the derivative property to the second function gives   Notice that the correction involving the initial value accounts for the constant difference between the two functions.  Without this correction, multiplying the transformed functions by would incorrectly produce different transforms for their identical derivatives.   "
},
{
  "id": "sec-laplace-transform-properties-20",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-properties-20",
  "type": "Checkpoint",
  "number": "1.3.36",
  "title": "",
  "body": "  Suppose that Determine the Laplace transform of in two ways:   Differentiate the function and then take the Laplace transform.    Use the derivative property of the Laplace transform.     Verify that both approaches produce the same result.   "
},
{
  "id": "sec-laplace-transform-properties-21",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-properties-21",
  "type": "Checkpoint",
  "number": "1.3.37",
  "title": "",
  "body": "  Determine the Laplace transform of each of the following functions.                     "
},
{
  "id": "sec-laplace-transform-properties-22",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-properties-22",
  "type": "Checkpoint",
  "number": "1.3.38",
  "title": "",
  "body": "  Suppose that and Determine the Laplace transform of without first determining the function .  Then use the inverse Laplace transform to determine both and .   "
},
{
  "id": "sec-laplace-transform-solving-first-order-4",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-solving-first-order-4",
  "type": "Example",
  "number": "1.3.39",
  "title": "Recovering a Function from Its Derivative.",
  "body": " Recovering a Function from Its Derivative   Consider the initial value problem From our study of integral calculus, we already know that the solution is We will now recover this same solution using the Laplace transform.  Taking the Laplace transform of both sides of the differential equation gives Using the derivative property and the table of Laplace transforms gives   Notice that the resulting equation no longer contains a derivative of an unknown function. Instead, it is an algebraic equation involving the transformed function .  Solving for gives Taking the inverse Laplace transform gives   Thus, we recover the same solution that we previously obtained using integration.   "
},
{
  "id": "sec-laplace-transform-solving-first-order-5",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-solving-first-order-5",
  "type": "Remark",
  "number": "1.3.40",
  "title": "",
  "body": " In the preceding example, we did not introduce an arbitrary constant and then determine its value using the initial condition.  Instead, the initial condition appeared immediately when we transformed the derivative of the unknown function.  Consequently, the transformed equation already incorporated the information provided by the initial condition.  "
},
{
  "id": "def-forcing-function",
  "level": "2",
  "url": "fo3.html#def-forcing-function",
  "type": "Definition",
  "number": "1.3.41",
  "title": "Forcing Function.",
  "body": " Forcing Function  forcing function  forcing term   Consider a first-order, linear differential equation of the form where and are constants and .  The function is called the forcing function or forcing term .  When for every value of , the differential equation is homogeneous. Otherwise, the differential equation is nonhomogeneous.   "
},
{
  "id": "sec-laplace-transform-solving-first-order-7",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-solving-first-order-7",
  "type": "Remark",
  "number": "1.3.42",
  "title": "",
  "body": " In mathematical models, a forcing function often describes an external influence on the quantity represented by the dependent variable.  For example, consider the differential equation where represents the amount of a substance present at time .  The expression describes a rate of removal proportional to the current amount of the substance. The expression might describe the rate at which the substance is being introduced from an external source.  When the forcing function is zero, the behavior of the quantity is determined entirely by the removal process and the initial amount. When the forcing function is nonzero, the external source also contributes to the behavior of the quantity.  "
},
{
  "id": "sec-laplace-transform-solving-first-order-8",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-solving-first-order-8",
  "type": "Example",
  "number": "1.3.43",
  "title": "Solving a Homogeneous Differential Equation.",
  "body": " Solving a Homogeneous Differential Equation   Solve the initial value problem Taking the Laplace transform of both sides gives Using linearity and the derivative property gives Solving for the transformed function gives Taking the inverse Laplace transform gives   Recall that this initial value problem could also be solved using separation of variables. Both techniques produce the same solution.   "
},
{
  "id": "sec-laplace-transform-solving-first-order-9",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-solving-first-order-9",
  "type": "Example",
  "number": "1.3.44",
  "title": "Solving a Differential Equation with Constant Forcing.",
  "body": " Solving a Differential Equation with Constant Forcing   Solve the initial value problem Taking the Laplace transform gives Consequently,   Although we have determined the transformed function, it is not immediately clear how to determine its inverse Laplace transform.  We need to express the transformed function as a linear combination of expressions that we recognize from our table of Laplace transforms.  Using partial fraction decomposition, write Multiplying both sides by gives Setting gives so . Setting gives so .  Consequently, Taking the inverse Laplace transform gives   Notice that and The exponential term accounts for the difference between the initial value and the constant solution .   "
},
{
  "id": "sec-laplace-transform-solving-first-order-10",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-solving-first-order-10",
  "type": "Remark",
  "number": "1.3.45",
  "title": "",
  "body": " The preceding example illustrates the importance of algebra when using the Laplace transform to solve differential equations.  After transforming the differential equation, the principal mathematical challenge is often not solving the resulting equation for the transformed function.  Rather, the challenge is rewriting the transformed function in a form which allows us to recognize its inverse Laplace transform.  Consequently, techniques such as factoring, completing the square, and partial fraction decomposition will play an important role in our use of the Laplace transform.  "
},
{
  "id": "sec-laplace-transform-solving-first-order-11",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-solving-first-order-11",
  "type": "Example",
  "number": "1.3.46",
  "title": "Solving a Differential Equation with Exponential Forcing.",
  "body": " Solving a Differential Equation with Exponential Forcing   Solve the initial value problem Taking the Laplace transform gives Consequently,   Using partial fraction decomposition, write Consequently, Setting gives so . Setting gives so .  Thus, Taking the inverse Laplace transform gives   Notice that the solution involves two exponential functions. The exponent is associated with the homogeneous differential equation while the exponent is associated with the forcing function.   "
},
{
  "id": "sec-laplace-transform-solving-first-order-12",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-solving-first-order-12",
  "type": "Example",
  "number": "1.3.47",
  "title": "Repeated Factors in the Transformed Equation.",
  "body": " Repeated Factors in the Transformed Equation   Consider the initial value problem This differential equation differs from the preceding example only in the exponential function appearing in the forcing term.  Taking the Laplace transform gives Consequently,   Unlike the preceding example, the denominator of the second term contains a repeated factor.  Recall that Consequently, taking the inverse Laplace transform gives   Notice that when the exponential function appearing in the forcing term is also a solution to the corresponding homogeneous equation, the resulting solution involves a product of a polynomial and an exponential function.  We will encounter this mathematical phenomenon again when investigating higher-order differential equations in Module SO.   "
},
{
  "id": "sec-laplace-transform-solving-first-order-13",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-solving-first-order-13",
  "type": "Example",
  "number": "1.3.48",
  "title": "Solving a Differential Equation with Polynomial Forcing.",
  "body": " Solving a Differential Equation with Polynomial Forcing   Solve the initial value problem Taking the Laplace transform gives Consequently,   Using partial fraction decomposition, write Multiplying by the common denominator gives Setting gives , while setting gives . Comparing coefficients of gives .  Consequently, Taking the inverse Laplace transform gives   Notice that the solution contains a polynomial component and an exponential component. The exponential component approaches zero as increases, while the polynomial component determines the long-term behavior of the solution.   "
},
{
  "id": "sec-laplace-transform-solving-first-order-14",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-solving-first-order-14",
  "type": "Example",
  "number": "1.3.49",
  "title": "Solving a Differential Equation with Sinusoidal Forcing.",
  "body": " Solving a Differential Equation with Sinusoidal Forcing   Suppose that we wish to solve the initial value problem Begin by taking the Laplace transform of the left-hand side: The transform of the right-hand side is given by Consequently, the transformed equation is   Solving for gives   The first term requires partial fraction decomposition. Since the denominator contains an irreducible quadratic factor, write Multiplying by the common denominator gives Expanding and collecting like terms gives Comparing coefficients gives the system Solving this system gives   Consequently,   We must now rewrite the transformed function so that each term corresponds to an expression appearing in our table of Laplace transforms.  In particular, notice that Consequently, Taking the inverse Laplace transform gives   Notice that the solution contains both an oscillatory component and an exponentially growing component. The oscillatory component is associated with the forcing function, while the exponential component is associated with the homogeneous differential equation.  Although the forcing function remains bounded, the solution itself does not remain bounded.   "
},
{
  "id": "thm-laplace-transform-first-order-ivp",
  "level": "2",
  "url": "fo3.html#thm-laplace-transform-first-order-ivp",
  "type": "Theorem",
  "number": "1.3.50",
  "title": "Transforming a First-Order Initial Value Problem.",
  "body": " Transforming a First-Order Initial Value Problem   Consider the initial value problem where and are constants and .  Suppose that the forcing function is continuous and of exponential order. If and then the transformed solution is given by     Taking the Laplace transform of both sides of the differential equation gives Using the derivative property gives Collecting the terms involving gives Consequently,    "
},
{
  "id": "fig-fo3-transform-process",
  "level": "2",
  "url": "fo3.html#fig-fo3-transform-process",
  "type": "Figure",
  "number": "1.3.51",
  "title": "",
  "body": " Solving a first-order initial value problem by changing its mathematical representation.         Initial Value Problem   ay'+by=f(t)    y(0)=y_0   Transformed Equation   (as+b)Y(s)    =F(s)+ay_0   Transformed Solution   Y(s)=\\frac{F(s)+ay_0}{as+b}   Solution   y(t)=\\mathcal{L}^{-1}\\{Y(s)\\}     \\mathcal{L}    Solve using  algebra    \\mathcal{L}^{-1}               "
},
{
  "id": "sec-laplace-transform-solving-first-order-18",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-solving-first-order-18",
  "type": "Remark",
  "number": "1.3.52",
  "title": "",
  "body": " The preceding theorem provides a general relationship between a first-order initial value problem and its transformed solution.  As illustrated in , solving a differential equation using the Laplace transform involves moving between two mathematical representations.  In the time domain, the unknown function satisfies a differential equation. In the transform domain, the transformed function satisfies an algebraic equation.  After determining the transformed function using algebra, we recover the solution to the original differential equation using the inverse Laplace transform.  "
},
{
  "id": "sec-laplace-transform-solving-first-order-20",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-solving-first-order-20",
  "type": "Remark",
  "number": "1.3.53",
  "title": "",
  "body": " The general transformed solution can be rewritten as   Notice that the first term depends on the initial condition but not on the forcing function. The second term depends on the forcing function but not on the initial condition.  Taking the inverse Laplace transform and using linearity gives   Thus, the solution can be understood as the sum of two contributions:   A contribution associated with the initial condition in the absence of forcing.    A contribution associated with the forcing function when the initial value is zero.     These contributions are sometimes referred to as the zero-input response and the zero-state response , respectively.  "
},
{
  "id": "sec-laplace-transform-solving-first-order-21",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-solving-first-order-21",
  "type": "Example",
  "number": "1.3.54",
  "title": "Initial Conditions and Forcing Contributions.",
  "body": " Initial Conditions and Forcing Contributions   Consider the family of initial value problems where is a constant.  Taking the Laplace transform gives Consequently, Using partial fraction decomposition, we obtain Taking the inverse Laplace transform gives   We can identify two distinct contributions to the solution: and The complete solution is given by    Investigating the contributions of the initial condition and the forcing function to the complete solution.    In , vary the initial value while keeping the forcing constant fixed.  Notice that changing the initial value changes the initial-condition contribution but does not change the forcing contribution.  Now vary the forcing constant while keeping the initial value fixed. Notice that changing the forcing constant changes the forcing contribution but does not change the initial-condition contribution.  Further, notice that Consequently,   Although the forcing function influences the subsequent behavior of the solution, the initial value is determined entirely by the initial condition.   "
},
{
  "id": "sec-laplace-transform-solving-first-order-22",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-solving-first-order-22",
  "type": "Remark",
  "number": "1.3.56",
  "title": "",
  "body": " We can also use the preceding example to investigate the long-term behavior of the solution.  Since we have and Consequently,   For this differential equation, the influence of the initial condition decreases over time, while the forcing function determines the limiting value of the solution.  However, this behavior is not exhibited by every linear differential equation. Recall the earlier example whose solution contained an exponentially growing component.  The distinction between the contributions of initial conditions and forcing functions will become increasingly important in our study of higher-order differential equations.  "
},
{
  "id": "sec-laplace-transform-solving-first-order-23",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-solving-first-order-23",
  "type": "Example",
  "number": "1.3.57",
  "title": "Comparing Solution Techniques.",
  "body": " Comparing Solution Techniques   Consider the initial value problem We previously used the Laplace transform to determine the solution   However, the differential equation is also separable. Rearranging gives The constant solution does not satisfy the initial condition. For solutions avoiding this value, separation of variables gives Applying the initial condition gives so . Consequently,   Both techniques produce the same solution, but the mathematical processes are different.  Separation of variables involves rearranging the differential equation and integrating. The Laplace transform involves changing the representation of the differential equation and solving an algebraic equation.  Further, when using separation of variables, the initial condition is typically applied after determining a family of solutions. When using the Laplace transform, the initial condition is incorporated directly into the transformed equation.   "
},
{
  "id": "sec-laplace-transform-solving-first-order-24",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-solving-first-order-24",
  "type": "Remark",
  "number": "1.3.58",
  "title": "",
  "body": " Although the Laplace transform is a powerful technique, it is not necessarily the most efficient technique for every differential equation.  For a simple separable differential equation, separation of variables may require substantially less computation.  Further, although we have developed a technique for solving first-order, linear differential equations having constant coefficients, the same algebraic procedure does not immediately extend to equations having variable coefficients or nonlinear terms.  For example, transforming requires us to understand how the Laplace transform interacts with multiplication by the independent variable.  Similarly, transforming does not allow us to replace the transform of with the square of .  Consequently, choosing an appropriate solution technique requires understanding the mathematical structure of the differential equation.  "
},
{
  "id": "sec-laplace-transform-solving-first-order-25",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-solving-first-order-25",
  "type": "Checkpoint",
  "number": "1.3.59",
  "title": "",
  "body": "  Show that the solution to the initial value problem is given by Use the Laplace transform to determine the solution.   "
},
{
  "id": "sec-laplace-transform-solving-first-order-26",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-solving-first-order-26",
  "type": "Checkpoint",
  "number": "1.3.60",
  "title": "",
  "body": "  Use the Laplace transform to solve each of the following initial value problems.    ,      ,      ,      ,      ,      ,      ,      ,      ,      ,       "
},
{
  "id": "sec-laplace-transform-solving-first-order-27",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-solving-first-order-27",
  "type": "Checkpoint",
  "number": "1.3.61",
  "title": "",
  "body": "  Suppose that the Laplace transform of the solution to an initial value problem is given by Further, suppose that the differential equation has the form    Determine the function using the inverse Laplace transform.    Determine the initial value .    Determine the forcing function .    Verify that the resulting initial value problem has the given transformed solution.      "
},
{
  "id": "sec-laplace-transform-solving-first-order-28",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-solving-first-order-28",
  "type": "Checkpoint",
  "number": "1.3.62",
  "title": "",
  "body": "  Consider the two initial value problems and    Use the Laplace transform to determine both solutions.    Determine the function .    Show that satisfies the homogeneous differential equation     Explain why the forcing function does not appear in the differential equation satisfied by the difference of the two solutions.      "
},
{
  "id": "sec-laplace-transform-solving-first-order-29",
  "level": "2",
  "url": "fo3.html#sec-laplace-transform-solving-first-order-29",
  "type": "Checkpoint",
  "number": "1.3.63",
  "title": "",
  "body": "  Consider the initial value problem    Determine the transformed solution in terms of and .    Determine the contribution to the solution associated with the initial condition.    Determine the contribution to the solution associated with the forcing function.    Determine the limiting value of the solution as .    Determine the relationship between and for which the solution is constant.      "
},
{
  "id": "fo4",
  "level": "1",
  "url": "fo4.html",
  "type": "Section",
  "number": "1.4",
  "title": "FO4: Slope Fields",
  "body": " FO4: Slope Fields     I can use a slope field to analyze the behaviors of solutions to a differential equation.      In the preceding sections, we developed two techniques for determining solutions to first-order differential equations: separation of variables and the Laplace transform.  However, not every differential equation can be solved using these techniques. Further, even when we can determine an expression for a solution, that expression may not provide an immediately recognizable description of the behavior of the solution.  Consider, for example, the differential equation This differential equation is neither linear nor separable. Consequently, neither of the solution techniques that we have developed thus far is directly applicable.  Nevertheless, the differential equation provides us with information about the behavior of its solutions.  Recall from our study of differential calculus that the derivative of a function at a particular input describes the slope of the line tangent to the graph of the function at that input.  Consequently, although we may not know an expression for a solution to a differential equation, we may still know something about the slopes of the lines tangent to its graph.  In this section, we will investigate how we can use this information to develop a graphical representation of a differential equation and use that representation to analyze the behavior of its solutions.    Constructing Slope Fields  Consider a first-order differential equation of the form If is a solution to the differential equation, then   Suppose that the graph of a solution passes through a point . In other words, suppose that Then the differential equation requires that   Thus, the differential equation determines the slope of the line tangent to any solution curve passing through the point .  Notice that we can determine this slope without knowing an expression for the solution itself.   Determining Slopes from a Differential Equation   Consider the differential equation Suppose that a solution to the differential equation satisfies Then the graph of the solution passes through the point .  Using the differential equation, we obtain Consequently, the slope of the line tangent to the solution curve at is one.  Similarly, if a solution passes through the point , then Consequently, the slope of the line tangent to that solution curve at is negative two.  Finally, if a solution passes through the point , then Consequently, the solution curve has a horizontal tangent line at that point.   The differential equation determines the slope associated with each point in the plane.           (2,1)    m=1      (1,3)    m=-2      (2,2)    m=0             In , a short line segment has been drawn at each of the three points. Each line segment has the slope prescribed by the differential equation at that point.  These line segments are not necessarily portions of solution curves. Rather, they indicate the directions that solution curves must follow as they pass through the corresponding points.    We can repeat the process illustrated in the preceding example at many different points in the plane.  For the differential equation some of the resulting slopes are given in the following table.   Slopes Associated with the Differential Equation                                                     Drawing a short line segment having the appropriate slope at each of these points produces a graphical representation of the differential equation.   Slope Field  slope field  direction field   Consider a first-order differential equation of the form A slope field , also called a direction field , is a graphical representation of the differential equation consisting of short line segments drawn at various points in the plane.  The line segment drawn at a point has slope provided that is defined.     A slope field for the differential equation .     f(x,y) = x-y               A differential equation of the form can be interpreted as a function assigning a slope to each point in its domain.  A slope field provides a graphical representation of this assignment.  Notice that the differential equation determines slopes at every point where is defined, even though we draw line segments at only finitely many points.  Consequently, the displayed slope field provides a sample of the information contained in the differential equation.    Constructing a Slope Field  To construct a slope field for a differential equation of the form we can use the following process.   Select a collection of points in the plane.    At each point , evaluate to determine the slope prescribed by the differential equation.    Draw a short line segment centered at each point having the corresponding slope.    Examine the resulting collection of line segments for patterns.       Recognizing Patterns in a Slope Field   Consider again the differential equation Notice that the slope prescribed at a point depends on the difference between its horizontal and vertical coordinates.  For example, the points all satisfy . Consequently, the line segments associated with these points are horizontal.  Similarly, the points all satisfy . Consequently, the line segments associated with these points all have slope one.  Thus, the differential equation prescribes the same slope at every point satisfying where is a constant.     Isocline  isocline   Consider a differential equation of the form An isocline is a curve along which the differential equation prescribes a constant slope.  More specifically, an isocline associated with the slope is a curve satisfying      For the differential equation the isoclines are given by These are parallel lines.  Notice that an isocline is not necessarily a solution curve. The isocline describes a collection of points at which the differential equation prescribes the same slope. Its own slope need not agree with the prescribed slope.     Consider the differential equation    Determine the slope prescribed at each of the points , , , and .    Determine the isocline associated with slope zero.    Determine the isocline associated with slope two.    Construct a slope field using a collection of points of your choice.         Solution Curves and Initial Conditions  A slope field represents a differential equation rather than an individual solution to that differential equation.  However, because the differential equation describes the derivative of a solution, the slope field provides information about the shape of its graph.   Solution Curve  solution curve   If is a solution to a differential equation on an interval , then the graph of over that interval is called a solution curve .    If is a solution to the differential equation then at every point on its graph, the slope of the tangent line agrees with the slope prescribed by the differential equation.  Informally, we can think of a solution curve as a curve that follows the directions indicated by the slope field.   Relating a Slope Field to a Family of Solutions   Consider the differential equation Notice that the expression on the right-hand side depends only on the independent variable.  Consequently, every point having the same horizontal coordinate is assigned the same slope, regardless of its vertical coordinate.  Since the differential equation is separable, we can determine its family of solutions:   Different values of produce different solution curves. However, all of these solution curves must follow the directions prescribed by the same slope field.   The slope field of together with three members of its family of solutions.     f(x,y) = 3*x^2-5  g(x) = x^3-5*x-4  h(x) = x^3-5*x  j(x) = x^3-5*x+4                    Notice that the solution curves in have the same shape but different vertical positions.  This occurs because changing the constant changes the value of the function without changing its derivative.     Recall from FO1 that an initial condition provides information about a particular solution to a differential equation.  Geometrically, an initial condition of the form specifies a point through which the corresponding solution curve must pass.  The differential equation then prescribes the slopes that the solution curve must exhibit as it passes through points in the plane.    Investigating Initial Conditions   Consider the initial value problem Using the family of solutions determined in the preceding example, we obtain Applying the initial condition gives Consequently, the solution is    Changing the initial condition selects a different solution curve within the same slope field.    In , vary the initial value .  Notice that changing the initial condition changes the solution curve but does not change the slope field.  Further, notice that the locations of the horizontal tangencies do not change as the initial value changes.  This occurs because the derivative of every member of the family is given by Consequently, every member of the family has horizontal tangencies when     Although the preceding differential equation produces solution curves that are vertical translations of one another, this is not a property of every differential equation.   When Slopes Depend on the Dependent Variable   Consider the differential equation Unlike the preceding example, the slope prescribed by this differential equation depends only on the dependent variable.  Consequently, points having the same vertical coordinate are assigned the same slope.  Recall from FO2 that the family of solutions is given by    The slope field of and several solution curves.     f(x,y) = y  g(x) = exp(x)  h(x) = 2*exp(x)  j(x) = -exp(x)  k(x) = -2*exp(x)            y=0                Notice that changing the constant does not simply translate the solution curve vertically.  Instead, changing changes the vertical scale of the curve and may change whether the solution is increasing, decreasing, or constant.  These differences are reflected in the slope field.     The preceding examples illustrate three possible structures for a first-order differential equation:   If , then the slopes depend only on the independent variable. The slope field exhibits a pattern of identical slopes along vertical lines.    If , then the slopes depend only on the dependent variable. The slope field exhibits a pattern of identical slopes along horizontal lines.    If , then the slopes may depend on both the independent and dependent variables.     Differential equations whose right-hand sides depend only on the dependent variable will be of particular interest in FO5.    Local Existence and Uniqueness   Consider the initial value problem Suppose that and are continuous on an open rectangle containing the point .  Then there exists a unique solution to the initial value problem on some open interval containing .     The preceding theorem provides a mathematical justification for interpreting an initial condition as selecting a particular solution curve.  Under the conditions of the theorem, there is exactly one local solution passing through the point specified by the initial condition.  Consequently, two distinct solution curves cannot intersect at a point in a region where the conditions of the theorem hold.  If two solution curves intersected, then there would be two different solutions satisfying the same initial condition. This would contradict uniqueness.  Notice that the theorem guarantees the existence of a solution on some interval containing the initial input. It does not guarantee that the solution exists for every real value of the independent variable.    When Uniqueness Is Not Guaranteed   Consider the initial value problem Notice that the function satisfies both the differential equation and the initial condition.  However, the function also satisfies both conditions, since    Two distinct solution curves passing through the origin for the differential equation .     f(x,y) = 3*abs(y)^(2\/3)  g(x) = x^3          y=x^3    y=0              Consequently, the initial value problem has more than one solution.  This does not contradict . Although is continuous everywhere, the partial derivative is not defined when .  Consequently, the conditions of the theorem are not satisfied at the point .      Analyzing the Qualitative Behavior of Solutions  Thus far, we have used slope fields primarily to investigate the relationship between differential equations and known solution curves.  However, one of the principal advantages of a slope field is that it can provide information about solutions whose expressions are unknown.  In particular, we can use a slope field to investigate the intervals on which solutions increase or decrease, the locations of possible extrema, and the ways in which solutions behave as the independent variable changes.   Increasing and Decreasing Behavior  Recall from differential calculus that the sign of the derivative provides information about whether a function is increasing or decreasing.  For a solution to the differential equation the sign of the derivative is determined by the sign of along the solution curve.   Interpreting the Sign of the Slope  Suppose that is a solution to the differential equation    On intervals where , the solution is increasing.    On intervals where , the solution is decreasing.    At points where , the solution curve has a horizontal tangent line.       Identifying Regions of Increasing and Decreasing Behavior   Consider the differential equation Notice that precisely when Consequently, solution curves are increasing while they lie below the line .  Similarly, solution curves are decreasing while they lie above the line .  At points along the line , the differential equation prescribes a slope of zero.   The line separates regions of positive and negative slopes for the differential equation .     f(x,y) = x-y  g(x) = x         y'<0   Decreasing    y'>0   Increasing   y=x            Notice that the behavior of a solution may change as the solution moves from one region to another.  A solution that initially lies above the line is initially decreasing. If the solution later crosses the line into the region below it, the solution begins increasing.      Horizontal Tangencies and Constant Solutions  Points at which the differential equation prescribes a slope of zero are particularly useful when investigating qualitative behavior.   Zero Isocline  zero isocline   For a differential equation of the form a zero isocline is a curve along which   Consequently, any solution curve passing through a point on a zero isocline has a horizontal tangent line at that point.     A zero isocline is not necessarily a solution curve.  For example, the zero isocline associated with the differential equation is the line .  However, the function is not a solution to the differential equation, since while   The zero isocline describes where solution curves have horizontal tangencies. It does not necessarily describe a curve that solutions follow.    Identifying Constant Solutions   Consider the differential equation The differential equation prescribes a slope of zero whenever Consequently, the zero isoclines are given by   Unlike the zero isocline in the preceding example, both of these curves are solution curves.  Indeed, the constant functions have derivatives equal to zero and satisfy the differential equation for every value of .   The slope field of contains two constant solution curves.     f(x,y) = y*(2-y)  g(x) = 2\/(1+7*exp(-2*x))  h(x) = 2\/(1+exp(-2*x))  j(x) = 2\/(1-(3\/7)*exp(-2*x))            y=0    y=2                Notice that the constant solution curves separate the plane into three regions.   When , the differential equation prescribes negative slopes.    When , the differential equation prescribes positive slopes.    When , the differential equation prescribes negative slopes.     Consequently, solutions beginning between zero and two increase, while solutions beginning above two decrease.  Further, since the conditions of hold everywhere for this differential equation, nonconstant solution curves cannot cross either constant solution curve.  Thus, a solution beginning between zero and two remains between zero and two throughout its interval of existence.     Constant solutions can provide important information about the behavior of nearby nonconstant solutions.  In FO5, we will investigate constant solutions in greater detail and develop terminology for describing how nearby solutions behave.     Investigating a Nonlinear Differential Equation   Analyzing Solutions without Determining Their Expressions   Consider the differential equation This differential equation is neither linear nor separable.  Although we cannot directly apply the solution techniques developed in FO2 and FO3, we can investigate the behavior of solutions using the information provided by the differential equation.  First, notice that the differential equation prescribes a slope of zero whenever Consequently, the zero isocline is given by   Equivalently, for , we can describe the zero isocline using the two branches   Neither branch is itself a solution to the differential equation. Instead, the branches describe points at which solution curves have horizontal tangencies.   The slope field of together with its zero isocline and several solution curves.     f(t,y) = t-y^2  g(t) = sqrt(t)  h(t) = -sqrt(t)            y=\\sqrt{t}    y=-\\sqrt{t}                For , we have for every real value of . Consequently, all solutions are decreasing while .  For , the sign of the derivative depends on the position of the solution curve relative to the zero isocline.  In particular,   If , then .    If , then .    If , then .     Consequently, we can identify regions of increasing and decreasing behavior without determining an expression for any individual solution.  Further, we can use the slope field to approximate the shapes of solution curves corresponding to different initial conditions.     A slope field can suggest information about the long-term behavior of a solution.  However, a displayed slope field represents only a finite portion of the plane. Consequently, we should distinguish between behavior suggested by a graphical representation and behavior established through a mathematical argument.  For example, a solution curve that appears to approach another curve within the displayed region need not continue doing so indefinitely.  Similarly, a solution curve leaving the displayed region does not, by itself, establish that the solution becomes unbounded.     Concavity of Solution Curves  Recall from differential calculus that the second derivative of a function provides information about the concavity of its graph.  Although a first-order differential equation describes the first derivative of a solution, we may also be able to use it to determine information about the second derivative.  Suppose that Along a solution curve, the dependent variable is itself a function of . Consequently, Assuming that the relevant partial derivatives exist and are continuous, differentiating with respect to gives   Thus, the differential equation can provide information about the concavity of solution curves without requiring an explicit expression for the solutions.    Consider the differential equation Differentiating both sides with respect to gives Substituting the original differential equation into this expression gives   Consequently, solution curves are concave up in regions where and concave down in regions where   Notice that the curve separating regions of different concavities is not the same as the curve separating regions of increasing and decreasing behavior.     When examining a slope field, we should distinguish between the sign of the slopes and how the slopes change along a solution curve.  The sign of the slopes provides information about increasing and decreasing behavior.  Changes in the slopes along a solution curve provide information about concavity.      Comparing Graphical and Algebraic Representations  When a differential equation can be solved using one of our previously developed techniques, we can compare the information obtained from a slope field with the information obtained from an explicit solution.   Predicting and Verifying the Behavior of a Solution   Consider the initial value problem Rearranging the differential equation gives    The slope field associated with the differential equation .     f(t,x) = (1-2*t)*x        (0,5)            Before determining an expression for the solution, let us use the differential equation and its slope field to predict its behavior.  Since the initial value is positive, the solution curve begins above the horizontal axis.  Notice that the function is a constant solution to the differential equation. By uniqueness, the solution satisfying cannot cross this constant solution curve.  Consequently, the solution remains positive throughout its interval of existence.  Since , the sign of the derivative is determined by the sign of .  Thus, we predict that the solution exhibits the following behavior:   The solution is increasing when .    The solution curve has a horizontal tangent line when .    The solution is decreasing when .     Consequently, the solution should attain a maximum value when .  We can verify these predictions by solving the differential equation using separation of variables.  Since the solution is positive, separating variables gives Applying the initial condition gives Consequently, the solution is   Differentiating the solution gives Since the exponential expression is positive, the sign of the derivative is determined by , just as we predicted.  Further, we can now determine the exact maximum value of the solution:   Since as , we also obtain    Investigating how different initial values influence solutions to .    In , vary the initial value.  Investigate how changing the initial value influences the increasing and decreasing behavior of the solution.  In particular, compare the behavior of solutions having positive initial values with the behavior of solutions having negative initial values.     The preceding example illustrates the complementary roles of graphical and algebraic representations.  Using the differential equation and its slope field, we were able to predict the increasing and decreasing behavior of the solution and the location of its maximum.  Using the explicit expression for the solution, we were able to determine the exact maximum value and establish its limiting behavior.  Neither representation is inherently more useful than the other in every situation. Their usefulness depends on the information that we wish to obtain.     Consider the differential equation    Describe the pattern that you expect to observe in its slope field.    Determine where solutions are increasing and decreasing.    Determine where solution curves have horizontal tangencies.    Determine the family of solutions and verify your predictions.         Consider the differential equation    Determine all constant solutions.    Identify regions of positive and negative slopes.    Construct a slope field.    Sketch solution curves corresponding to the initial conditions , , and .    Describe the qualitative behavior of each solution.         Consider the differential equation    Determine the zero isocline.    Identify regions of increasing and decreasing behavior.    Determine whether the zero isocline is itself a solution curve.    Determine an expression for in terms of and .    Determine the regions in which solution curves are concave up or concave down.         Construct examples of differential equations whose slope fields exhibit each of the following characteristics.   Identical slopes along every vertical line.    Identical slopes along every horizontal line.    Horizontal tangencies along the line .    Horizontal tangencies along the parabola .    Exactly two constant solutions.        Understanding Slope Fields  A first-order differential equation describes a relationship between a function and its derivative. A slope field provides a graphical representation of that relationship.  The following ideas are particularly important:   A differential equation of the form assigns a slope to each point in its domain.    A slope field represents these slopes using short line segments.    Solution curves follow the directions prescribed by the differential equation.    An initial condition specifies a point through which a solution curve must pass.    Under appropriate conditions, distinct solution curves cannot intersect.    The signs of the slopes provide information about increasing and decreasing behavior.    Zero isoclines identify points at which solution curves have horizontal tangencies.    Constant solutions can help us understand the behavior of nearby solutions.    Qualitative information about solutions can often be obtained without determining explicit expressions for those solutions.      Throughout this section, we have investigated slope fields associated with differential equations whose right-hand sides may depend on both the independent and dependent variables.  However, we have observed that differential equations of the form produce slope fields having a particularly useful structure.  Since the slopes depend only on the dependent variable, much of the qualitative information contained in the slope field can be represented using a simpler graphical representation.  In the next section, we will investigate these differential equations, identify their constant solutions, and develop a technique for representing their qualitative behavior using a phase line.   "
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
  "id": "sec-slope-fields-construction-6",
  "level": "2",
  "url": "fo4.html#sec-slope-fields-construction-6",
  "type": "Example",
  "number": "1.4.1",
  "title": "Determining Slopes from a Differential Equation.",
  "body": " Determining Slopes from a Differential Equation   Consider the differential equation Suppose that a solution to the differential equation satisfies Then the graph of the solution passes through the point .  Using the differential equation, we obtain Consequently, the slope of the line tangent to the solution curve at is one.  Similarly, if a solution passes through the point , then Consequently, the slope of the line tangent to that solution curve at is negative two.  Finally, if a solution passes through the point , then Consequently, the solution curve has a horizontal tangent line at that point.   The differential equation determines the slope associated with each point in the plane.           (2,1)    m=1      (1,3)    m=-2      (2,2)    m=0             In , a short line segment has been drawn at each of the three points. Each line segment has the slope prescribed by the differential equation at that point.  These line segments are not necessarily portions of solution curves. Rather, they indicate the directions that solution curves must follow as they pass through the corresponding points.   "
},
{
  "id": "table-fo4-slopes",
  "level": "2",
  "url": "fo4.html#table-fo4-slopes",
  "type": "Table",
  "number": "1.4.3",
  "title": "Slopes Associated with the Differential Equation <span class=\"process-math\">\\(y'=x-y\\)<\/span>",
  "body": " Slopes Associated with the Differential Equation                                                    "
},
{
  "id": "def-slope-field",
  "level": "2",
  "url": "fo4.html#def-slope-field",
  "type": "Definition",
  "number": "1.4.4",
  "title": "Slope Field.",
  "body": " Slope Field  slope field  direction field   Consider a first-order differential equation of the form A slope field , also called a direction field , is a graphical representation of the differential equation consisting of short line segments drawn at various points in the plane.  The line segment drawn at a point has slope provided that is defined.   "
},
{
  "id": "fig-fo4-basic-slope-field",
  "level": "2",
  "url": "fo4.html#fig-fo4-basic-slope-field",
  "type": "Figure",
  "number": "1.4.5",
  "title": "",
  "body": " A slope field for the differential equation .     f(x,y) = x-y             "
},
{
  "id": "sec-slope-fields-construction-13",
  "level": "2",
  "url": "fo4.html#sec-slope-fields-construction-13",
  "type": "Remark",
  "number": "1.4.6",
  "title": "",
  "body": " A differential equation of the form can be interpreted as a function assigning a slope to each point in its domain.  A slope field provides a graphical representation of this assignment.  Notice that the differential equation determines slopes at every point where is defined, even though we draw line segments at only finitely many points.  Consequently, the displayed slope field provides a sample of the information contained in the differential equation.  "
},
{
  "id": "sec-slope-fields-construction-15",
  "level": "2",
  "url": "fo4.html#sec-slope-fields-construction-15",
  "type": "Example",
  "number": "1.4.7",
  "title": "Recognizing Patterns in a Slope Field.",
  "body": " Recognizing Patterns in a Slope Field   Consider again the differential equation Notice that the slope prescribed at a point depends on the difference between its horizontal and vertical coordinates.  For example, the points all satisfy . Consequently, the line segments associated with these points are horizontal.  Similarly, the points all satisfy . Consequently, the line segments associated with these points all have slope one.  Thus, the differential equation prescribes the same slope at every point satisfying where is a constant.   "
},
{
  "id": "def-isocline",
  "level": "2",
  "url": "fo4.html#def-isocline",
  "type": "Definition",
  "number": "1.4.8",
  "title": "Isocline.",
  "body": " Isocline  isocline   Consider a differential equation of the form An isocline is a curve along which the differential equation prescribes a constant slope.  More specifically, an isocline associated with the slope is a curve satisfying    "
},
{
  "id": "sec-slope-fields-construction-17",
  "level": "2",
  "url": "fo4.html#sec-slope-fields-construction-17",
  "type": "Remark",
  "number": "1.4.9",
  "title": "",
  "body": " For the differential equation the isoclines are given by These are parallel lines.  Notice that an isocline is not necessarily a solution curve. The isocline describes a collection of points at which the differential equation prescribes the same slope. Its own slope need not agree with the prescribed slope.  "
},
{
  "id": "sec-slope-fields-construction-18",
  "level": "2",
  "url": "fo4.html#sec-slope-fields-construction-18",
  "type": "Checkpoint",
  "number": "1.4.10",
  "title": "",
  "body": "  Consider the differential equation    Determine the slope prescribed at each of the points , , , and .    Determine the isocline associated with slope zero.    Determine the isocline associated with slope two.    Construct a slope field using a collection of points of your choice.      "
},
{
  "id": "def-solution-curve",
  "level": "2",
  "url": "fo4.html#def-solution-curve",
  "type": "Definition",
  "number": "1.4.11",
  "title": "Solution Curve.",
  "body": " Solution Curve  solution curve   If is a solution to a differential equation on an interval , then the graph of over that interval is called a solution curve .   "
},
{
  "id": "sec-slope-fields-solution-curves-7",
  "level": "2",
  "url": "fo4.html#sec-slope-fields-solution-curves-7",
  "type": "Example",
  "number": "1.4.12",
  "title": "Relating a Slope Field to a Family of Solutions.",
  "body": " Relating a Slope Field to a Family of Solutions   Consider the differential equation Notice that the expression on the right-hand side depends only on the independent variable.  Consequently, every point having the same horizontal coordinate is assigned the same slope, regardless of its vertical coordinate.  Since the differential equation is separable, we can determine its family of solutions:   Different values of produce different solution curves. However, all of these solution curves must follow the directions prescribed by the same slope field.   The slope field of together with three members of its family of solutions.     f(x,y) = 3*x^2-5  g(x) = x^3-5*x-4  h(x) = x^3-5*x  j(x) = x^3-5*x+4                    Notice that the solution curves in have the same shape but different vertical positions.  This occurs because changing the constant changes the value of the function without changing its derivative.   "
},
{
  "id": "sec-slope-fields-solution-curves-8",
  "level": "2",
  "url": "fo4.html#sec-slope-fields-solution-curves-8",
  "type": "Remark",
  "number": "1.4.14",
  "title": "",
  "body": " Recall from FO1 that an initial condition provides information about a particular solution to a differential equation.  Geometrically, an initial condition of the form specifies a point through which the corresponding solution curve must pass.  The differential equation then prescribes the slopes that the solution curve must exhibit as it passes through points in the plane.  "
},
{
  "id": "sec-slope-fields-solution-curves-9",
  "level": "2",
  "url": "fo4.html#sec-slope-fields-solution-curves-9",
  "type": "Example",
  "number": "1.4.15",
  "title": "Investigating Initial Conditions.",
  "body": " Investigating Initial Conditions   Consider the initial value problem Using the family of solutions determined in the preceding example, we obtain Applying the initial condition gives Consequently, the solution is    Changing the initial condition selects a different solution curve within the same slope field.    In , vary the initial value .  Notice that changing the initial condition changes the solution curve but does not change the slope field.  Further, notice that the locations of the horizontal tangencies do not change as the initial value changes.  This occurs because the derivative of every member of the family is given by Consequently, every member of the family has horizontal tangencies when    "
},
{
  "id": "sec-slope-fields-solution-curves-11",
  "level": "2",
  "url": "fo4.html#sec-slope-fields-solution-curves-11",
  "type": "Example",
  "number": "1.4.17",
  "title": "When Slopes Depend on the Dependent Variable.",
  "body": " When Slopes Depend on the Dependent Variable   Consider the differential equation Unlike the preceding example, the slope prescribed by this differential equation depends only on the dependent variable.  Consequently, points having the same vertical coordinate are assigned the same slope.  Recall from FO2 that the family of solutions is given by    The slope field of and several solution curves.     f(x,y) = y  g(x) = exp(x)  h(x) = 2*exp(x)  j(x) = -exp(x)  k(x) = -2*exp(x)            y=0                Notice that changing the constant does not simply translate the solution curve vertically.  Instead, changing changes the vertical scale of the curve and may change whether the solution is increasing, decreasing, or constant.  These differences are reflected in the slope field.   "
},
{
  "id": "sec-slope-fields-solution-curves-12",
  "level": "2",
  "url": "fo4.html#sec-slope-fields-solution-curves-12",
  "type": "Remark",
  "number": "1.4.19",
  "title": "",
  "body": " The preceding examples illustrate three possible structures for a first-order differential equation:   If , then the slopes depend only on the independent variable. The slope field exhibits a pattern of identical slopes along vertical lines.    If , then the slopes depend only on the dependent variable. The slope field exhibits a pattern of identical slopes along horizontal lines.    If , then the slopes may depend on both the independent and dependent variables.     Differential equations whose right-hand sides depend only on the dependent variable will be of particular interest in FO5.  "
},
{
  "id": "thm-fo4-existence-uniqueness",
  "level": "2",
  "url": "fo4.html#thm-fo4-existence-uniqueness",
  "type": "Theorem",
  "number": "1.4.20",
  "title": "Local Existence and Uniqueness.",
  "body": " Local Existence and Uniqueness   Consider the initial value problem Suppose that and are continuous on an open rectangle containing the point .  Then there exists a unique solution to the initial value problem on some open interval containing .   "
},
{
  "id": "sec-slope-fields-solution-curves-14",
  "level": "2",
  "url": "fo4.html#sec-slope-fields-solution-curves-14",
  "type": "Remark",
  "number": "1.4.21",
  "title": "",
  "body": " The preceding theorem provides a mathematical justification for interpreting an initial condition as selecting a particular solution curve.  Under the conditions of the theorem, there is exactly one local solution passing through the point specified by the initial condition.  Consequently, two distinct solution curves cannot intersect at a point in a region where the conditions of the theorem hold.  If two solution curves intersected, then there would be two different solutions satisfying the same initial condition. This would contradict uniqueness.  Notice that the theorem guarantees the existence of a solution on some interval containing the initial input. It does not guarantee that the solution exists for every real value of the independent variable.  "
},
{
  "id": "sec-slope-fields-solution-curves-15",
  "level": "2",
  "url": "fo4.html#sec-slope-fields-solution-curves-15",
  "type": "Example",
  "number": "1.4.22",
  "title": "When Uniqueness Is Not Guaranteed.",
  "body": " When Uniqueness Is Not Guaranteed   Consider the initial value problem Notice that the function satisfies both the differential equation and the initial condition.  However, the function also satisfies both conditions, since    Two distinct solution curves passing through the origin for the differential equation .     f(x,y) = 3*abs(y)^(2\/3)  g(x) = x^3          y=x^3    y=0              Consequently, the initial value problem has more than one solution.  This does not contradict . Although is continuous everywhere, the partial derivative is not defined when .  Consequently, the conditions of the theorem are not satisfied at the point .   "
},
{
  "id": "sec-fo4-increasing-decreasing-5",
  "level": "2",
  "url": "fo4.html#sec-fo4-increasing-decreasing-5",
  "type": "Example",
  "number": "1.4.24",
  "title": "Identifying Regions of Increasing and Decreasing Behavior.",
  "body": " Identifying Regions of Increasing and Decreasing Behavior   Consider the differential equation Notice that precisely when Consequently, solution curves are increasing while they lie below the line .  Similarly, solution curves are decreasing while they lie above the line .  At points along the line , the differential equation prescribes a slope of zero.   The line separates regions of positive and negative slopes for the differential equation .     f(x,y) = x-y  g(x) = x         y'<0   Decreasing    y'>0   Increasing   y=x            Notice that the behavior of a solution may change as the solution moves from one region to another.  A solution that initially lies above the line is initially decreasing. If the solution later crosses the line into the region below it, the solution begins increasing.   "
},
{
  "id": "def-zero-isocline",
  "level": "2",
  "url": "fo4.html#def-zero-isocline",
  "type": "Definition",
  "number": "1.4.26",
  "title": "Zero Isocline.",
  "body": " Zero Isocline  zero isocline   For a differential equation of the form a zero isocline is a curve along which   Consequently, any solution curve passing through a point on a zero isocline has a horizontal tangent line at that point.   "
},
{
  "id": "sec-fo4-horizontal-tangencies-4",
  "level": "2",
  "url": "fo4.html#sec-fo4-horizontal-tangencies-4",
  "type": "Remark",
  "number": "1.4.27",
  "title": "",
  "body": " A zero isocline is not necessarily a solution curve.  For example, the zero isocline associated with the differential equation is the line .  However, the function is not a solution to the differential equation, since while   The zero isocline describes where solution curves have horizontal tangencies. It does not necessarily describe a curve that solutions follow.  "
},
{
  "id": "sec-fo4-horizontal-tangencies-5",
  "level": "2",
  "url": "fo4.html#sec-fo4-horizontal-tangencies-5",
  "type": "Example",
  "number": "1.4.28",
  "title": "Identifying Constant Solutions.",
  "body": " Identifying Constant Solutions   Consider the differential equation The differential equation prescribes a slope of zero whenever Consequently, the zero isoclines are given by   Unlike the zero isocline in the preceding example, both of these curves are solution curves.  Indeed, the constant functions have derivatives equal to zero and satisfy the differential equation for every value of .   The slope field of contains two constant solution curves.     f(x,y) = y*(2-y)  g(x) = 2\/(1+7*exp(-2*x))  h(x) = 2\/(1+exp(-2*x))  j(x) = 2\/(1-(3\/7)*exp(-2*x))            y=0    y=2                Notice that the constant solution curves separate the plane into three regions.   When , the differential equation prescribes negative slopes.    When , the differential equation prescribes positive slopes.    When , the differential equation prescribes negative slopes.     Consequently, solutions beginning between zero and two increase, while solutions beginning above two decrease.  Further, since the conditions of hold everywhere for this differential equation, nonconstant solution curves cannot cross either constant solution curve.  Thus, a solution beginning between zero and two remains between zero and two throughout its interval of existence.   "
},
{
  "id": "sec-fo4-horizontal-tangencies-6",
  "level": "2",
  "url": "fo4.html#sec-fo4-horizontal-tangencies-6",
  "type": "Remark",
  "number": "1.4.30",
  "title": "",
  "body": " Constant solutions can provide important information about the behavior of nearby nonconstant solutions.  In FO5, we will investigate constant solutions in greater detail and develop terminology for describing how nearby solutions behave.  "
},
{
  "id": "sec-fo4-qualitative-nonlinear-2",
  "level": "2",
  "url": "fo4.html#sec-fo4-qualitative-nonlinear-2",
  "type": "Example",
  "number": "1.4.31",
  "title": "Analyzing Solutions without Determining Their Expressions.",
  "body": " Analyzing Solutions without Determining Their Expressions   Consider the differential equation This differential equation is neither linear nor separable.  Although we cannot directly apply the solution techniques developed in FO2 and FO3, we can investigate the behavior of solutions using the information provided by the differential equation.  First, notice that the differential equation prescribes a slope of zero whenever Consequently, the zero isocline is given by   Equivalently, for , we can describe the zero isocline using the two branches   Neither branch is itself a solution to the differential equation. Instead, the branches describe points at which solution curves have horizontal tangencies.   The slope field of together with its zero isocline and several solution curves.     f(t,y) = t-y^2  g(t) = sqrt(t)  h(t) = -sqrt(t)            y=\\sqrt{t}    y=-\\sqrt{t}                For , we have for every real value of . Consequently, all solutions are decreasing while .  For , the sign of the derivative depends on the position of the solution curve relative to the zero isocline.  In particular,   If , then .    If , then .    If , then .     Consequently, we can identify regions of increasing and decreasing behavior without determining an expression for any individual solution.  Further, we can use the slope field to approximate the shapes of solution curves corresponding to different initial conditions.   "
},
{
  "id": "sec-fo4-qualitative-nonlinear-3",
  "level": "2",
  "url": "fo4.html#sec-fo4-qualitative-nonlinear-3",
  "type": "Remark",
  "number": "1.4.33",
  "title": "",
  "body": " A slope field can suggest information about the long-term behavior of a solution.  However, a displayed slope field represents only a finite portion of the plane. Consequently, we should distinguish between behavior suggested by a graphical representation and behavior established through a mathematical argument.  For example, a solution curve that appears to approach another curve within the displayed region need not continue doing so indefinitely.  Similarly, a solution curve leaving the displayed region does not, by itself, establish that the solution becomes unbounded.  "
},
{
  "id": "sec-fo4-concavity-6",
  "level": "2",
  "url": "fo4.html#sec-fo4-concavity-6",
  "type": "Example",
  "number": "1.4.34",
  "title": "",
  "body": "  Consider the differential equation Differentiating both sides with respect to gives Substituting the original differential equation into this expression gives   Consequently, solution curves are concave up in regions where and concave down in regions where   Notice that the curve separating regions of different concavities is not the same as the curve separating regions of increasing and decreasing behavior.   "
},
{
  "id": "sec-fo4-concavity-7",
  "level": "2",
  "url": "fo4.html#sec-fo4-concavity-7",
  "type": "Remark",
  "number": "1.4.35",
  "title": "",
  "body": " When examining a slope field, we should distinguish between the sign of the slopes and how the slopes change along a solution curve.  The sign of the slopes provides information about increasing and decreasing behavior.  Changes in the slopes along a solution curve provide information about concavity.  "
},
{
  "id": "sec-fo4-comparing-representations-3",
  "level": "2",
  "url": "fo4.html#sec-fo4-comparing-representations-3",
  "type": "Example",
  "number": "1.4.36",
  "title": "Predicting and Verifying the Behavior of a Solution.",
  "body": " Predicting and Verifying the Behavior of a Solution   Consider the initial value problem Rearranging the differential equation gives    The slope field associated with the differential equation .     f(t,x) = (1-2*t)*x        (0,5)            Before determining an expression for the solution, let us use the differential equation and its slope field to predict its behavior.  Since the initial value is positive, the solution curve begins above the horizontal axis.  Notice that the function is a constant solution to the differential equation. By uniqueness, the solution satisfying cannot cross this constant solution curve.  Consequently, the solution remains positive throughout its interval of existence.  Since , the sign of the derivative is determined by the sign of .  Thus, we predict that the solution exhibits the following behavior:   The solution is increasing when .    The solution curve has a horizontal tangent line when .    The solution is decreasing when .     Consequently, the solution should attain a maximum value when .  We can verify these predictions by solving the differential equation using separation of variables.  Since the solution is positive, separating variables gives Applying the initial condition gives Consequently, the solution is   Differentiating the solution gives Since the exponential expression is positive, the sign of the derivative is determined by , just as we predicted.  Further, we can now determine the exact maximum value of the solution:   Since as , we also obtain    Investigating how different initial values influence solutions to .    In , vary the initial value.  Investigate how changing the initial value influences the increasing and decreasing behavior of the solution.  In particular, compare the behavior of solutions having positive initial values with the behavior of solutions having negative initial values.   "
},
{
  "id": "sec-fo4-comparing-representations-4",
  "level": "2",
  "url": "fo4.html#sec-fo4-comparing-representations-4",
  "type": "Remark",
  "number": "1.4.39",
  "title": "",
  "body": " The preceding example illustrates the complementary roles of graphical and algebraic representations.  Using the differential equation and its slope field, we were able to predict the increasing and decreasing behavior of the solution and the location of its maximum.  Using the explicit expression for the solution, we were able to determine the exact maximum value and establish its limiting behavior.  Neither representation is inherently more useful than the other in every situation. Their usefulness depends on the information that we wish to obtain.  "
},
{
  "id": "sec-fo4-comparing-representations-5",
  "level": "2",
  "url": "fo4.html#sec-fo4-comparing-representations-5",
  "type": "Checkpoint",
  "number": "1.4.40",
  "title": "",
  "body": "  Consider the differential equation    Describe the pattern that you expect to observe in its slope field.    Determine where solutions are increasing and decreasing.    Determine where solution curves have horizontal tangencies.    Determine the family of solutions and verify your predictions.      "
},
{
  "id": "sec-fo4-comparing-representations-6",
  "level": "2",
  "url": "fo4.html#sec-fo4-comparing-representations-6",
  "type": "Checkpoint",
  "number": "1.4.41",
  "title": "",
  "body": "  Consider the differential equation    Determine all constant solutions.    Identify regions of positive and negative slopes.    Construct a slope field.    Sketch solution curves corresponding to the initial conditions , , and .    Describe the qualitative behavior of each solution.      "
},
{
  "id": "sec-fo4-comparing-representations-7",
  "level": "2",
  "url": "fo4.html#sec-fo4-comparing-representations-7",
  "type": "Checkpoint",
  "number": "1.4.42",
  "title": "",
  "body": "  Consider the differential equation    Determine the zero isocline.    Identify regions of increasing and decreasing behavior.    Determine whether the zero isocline is itself a solution curve.    Determine an expression for in terms of and .    Determine the regions in which solution curves are concave up or concave down.      "
},
{
  "id": "sec-fo4-comparing-representations-8",
  "level": "2",
  "url": "fo4.html#sec-fo4-comparing-representations-8",
  "type": "Checkpoint",
  "number": "1.4.43",
  "title": "",
  "body": "  Construct examples of differential equations whose slope fields exhibit each of the following characteristics.   Identical slopes along every vertical line.    Identical slopes along every horizontal line.    Horizontal tangencies along the line .    Horizontal tangencies along the parabola .    Exactly two constant solutions.      "
},
{
  "id": "fo5",
  "level": "1",
  "url": "fo5.html",
  "type": "Section",
  "number": "1.5",
  "title": "FO5: Equilibrium Solutions &amp; Autonomous Equations",
  "body": " FO5: Equilibrium Solutions & Autonomous Equations     I can determine the equilibrium solutions of autonomous differential equations and use a phase line (and associated terminology) to describe their behavior.      In FO4, we investigated how a slope field can provide information about the behavior of solutions to a differential equation without requiring us to determine expressions for those solutions.  In particular, we observed that the differential equation prescribes a slope at each point in its domain. The slope field provides a graphical representation of this assignment of slopes.  However, suppose that the rate of change of a quantity depends only on the current value of that quantity.  For example, consider a population whose rate of growth depends only on the current size of the population. Two populations of the same size would experience the same rate of growth, regardless of when they attain that size.  A differential equation describing such a relationship might take the form Notice that the independent variable does not appear explicitly on the right-hand side of the differential equation.  In this section, we will investigate how this additional structure allows us to simplify the graphical representation of a differential equation and develop a more systematic approach to analyzing the behavior of its solutions.    Autonomous Equations   Autonomous Equation  autonomous equation   A first-order differential equation is said to be autonomous if it can be written in the form That is, the rate of change of the dependent variable depends only on the value of the dependent variable and not explicitly on the independent variable.     Identifying Autonomous Differential Equations   Consider the differential equations Each of these differential equations is autonomous because the expression on the right-hand side depends only on the dependent variable.  On the other hand, the differential equations are not autonomous because the expressions on the right-hand sides depend explicitly on the independent variable.     The classification of a differential equation as autonomous is distinct from its classification as linear or nonlinear.  For example, the differential equation is both linear and autonomous, whereas the differential equation is nonlinear and autonomous.  Consequently, determining whether a differential equation is autonomous provides information about its structure that is not captured by determining whether it is linear or nonlinear.   To understand why autonomous differential equations are particularly useful when investigating qualitative behavior, recall how we construct a slope field.  For a differential equation of the form the slope associated with the point is given by .  However, if the differential equation is autonomous, then the slope associated with the point is simply Consequently, every point having the same vertical coordinate is assigned the same slope.   Comparing the slope fields of the nonautonomous equation and the autonomous equation .      f(x,y)=x-y        y'=x-y            f(x,y)=2-y        y'=2-y           In , notice that the slope field of the autonomous differential equation exhibits a pattern of identical slopes along horizontal lines.  Consequently, if we know the slopes along one vertical line in the slope field, then we know the slopes along every other vertical line.  Much of the information contained in the slope field is therefore repeated. We will use this observation to develop a simpler graphical representation of an autonomous differential equation.   Solving Autonomous Equations  Every first-order autonomous differential equation of the form is separable.  On intervals where , separating variables gives Integrating both sides gives   However, it may not be possible to evaluate the integral using elementary functions or to solve the resulting equation explicitly for .  Further, dividing by may exclude constant solutions for which .  Consequently, qualitative analysis remains useful even though autonomous differential equations are separable.    Logistic Growth as an Autonomous Equation   Consider the differential equation This differential equation is of the form associated with logistic growth.  Since the differential equation is autonomous, the rate of change of depends only on the current value of .  Before determining an expression for a solution, let us investigate the rates of change prescribed by the differential equation.   Selected Rates of Change for       Behavior      Decreasing      Zero rate of change      Increasing      Increasing      Zero rate of change      Decreasing     Notice that the sign of the rate of change depends on the position of relative to zero and five.  Using separation of variables, we can determine the nonconstant solutions where is a nonzero constant and the solution is defined on an interval on which the denominator is nonzero.  The differential equation also admits the constant solutions    The slope field of together with several solution curves.     f(x,y)=0.1*y*(5-y)  sol(x,b)=5*b\/(b+(5-b)*exp(-0.5*x))  g1(x)=sol(x,0.5)  g2(x)=sol(x,1.5)  g3(x)=sol(x,3)  g4(x)=sol(x,6)  g5(x)=sol(x,7)  g6(x)=sol(x,-0.5)                             Notice in that the constant solution curves separate the plane into three regions.  Solutions beginning between zero and five increase toward five, whereas solutions beginning above five decrease toward five.  Solutions beginning below zero decrease away from zero.  If the differential equation describes the growth of a population, then the value represents the carrying capacity of the system. Negative values of , although mathematically meaningful, would not be meaningful in that population context.     Although the explicit solution allows us to verify the behavior observed in the slope field, much of this behavior can be determined directly from the differential equation.  In particular, the sign of tells us whether solutions increase or decrease.  Further, the values at which identify constant solutions that organize the behavior of the nonconstant solutions.     Equilibrium Solutions & Phase Lines   Equilibrium Solutions  In the preceding example, we observed that certain values of the dependent variable result in a rate of change equal to zero.  Since the differential equation is autonomous, the rate of change remains zero whenever the dependent variable remains at one of those values.  Consequently, these values give rise to constant solutions.   Equilibrium Solution  equilibrium solution  equilibrium point   Consider an autonomous differential equation of the form If a constant satisfies then the constant function is called an equilibrium solution to the differential equation.  The corresponding value is called an equilibrium point or an equilibrium value .    To understand why the condition produces an equilibrium solution, suppose that Since is constant, Substituting the constant function into the differential equation gives Thus, the constant function satisfies the differential equation precisely when .   We should distinguish between an equilibrium point and an equilibrium solution.  An equilibrium point is a value of the dependent variable, whereas an equilibrium solution is a constant function taking that value.  For example, for the differential equation the number five is an equilibrium point, while the constant function is an equilibrium solution.    Determining Equilibrium Solutions   Consider the differential equation To determine its equilibrium solutions, we solve The resulting equilibrium points are Consequently, the equilibrium solutions are the constant functions   Notice that we have determined three solutions to the differential equation without using separation of variables or the Laplace transform.     Equations without Equilibrium Solutions   Consider the autonomous differential equation An equilibrium point would satisfy Since this equation has no real solutions, the differential equation has no real equilibrium solutions.  Further, since for every real value of , every real solution is increasing throughout its interval of existence.     An autonomous differential equation need not have an equilibrium solution.  It may have no equilibrium solutions, finitely many equilibrium solutions, or infinitely many equilibrium solutions.  For example, the differential equation has an equilibrium solution corresponding to every integer multiple of .     From Slope Fields to Phase Lines  Recall that the slope field of an autonomous differential equation contains identical slopes along horizontal lines.  Consequently, we can determine whether a solution increases or decreases at a particular value of the dependent variable without knowing the value of the independent variable.  For example, consider again If , then Regardless of when a solution attains the value two, the solution is increasing at that point.  Similarly, if , then Regardless of when a solution attains the value six, the solution is decreasing at that point.  Thus, rather than drawing a slope field in a two-dimensional coordinate plane, we can represent the direction of change using arrows on a single axis representing the dependent variable.   Phase Line\/Phase Diagram  phase line  phase diagram   A phase line , also called a phase diagram in the context of a scalar autonomous differential equation, is a one-dimensional graphical representation of the direction of change of solutions to   Equilibrium points are marked on the line, and arrows indicate whether the dependent variable increases or decreases between equilibrium points.     The phase line associated with .        y    0    5         y'\\lt 0    y'\\gt 0    y'\\lt 0             The phase line in contains much of the qualitative information present in the slope field in .  In particular,   The equilibrium points are located at zero and five.    The downward arrow below zero indicates that solutions decrease when .    The upward arrow between zero and five indicates that solutions increase when .    The downward arrow above five indicates that solutions decrease when .      The arrows on a phase line describe the direction in which the dependent variable changes as the independent variable increases.  They do not describe the magnitude of the rate of change.  Consequently, a phase line is a simpler representation than a slope field, but it does not retain all of the information contained in the slope field.    A phase line can be drawn vertically or horizontally.  When drawn vertically, upward arrows indicate increasing behavior and downward arrows indicate decreasing behavior.  When drawn horizontally, rightward arrows indicate increasing behavior and leftward arrows indicate decreasing behavior.  In these notes, we will generally draw phase lines vertically so that their orientation agrees with the dependent-variable axis of a slope field.    Constructing a Phase Line  Suppose that is continuous on an interval and that we wish to construct a phase line for    Determine the equilibrium points by solving .    Draw a line representing the dependent variable and mark the equilibrium points.    Determine the sign of on each interval between consecutive equilibrium points and on the remaining intervals of the domain.    Draw an arrow in the direction of increasing values wherever .    Draw an arrow in the direction of decreasing values wherever .       Continuity is important in the preceding process.  If is continuous and has no zeros on an interval, then the Intermediate Value Theorem guarantees that cannot change signs on that interval.  Consequently, evaluating at one point in such an interval is sufficient to determine its sign throughout the interval.    Constructing a Phase Line Algebraically   Consider the differential equation We previously determined the equilibrium points These equilibrium points partition the real number line into four intervals.  Since the function is continuous, we can determine its sign on each interval by evaluating it at a representative value.   Sign Analysis for     Interval  Test Value   Direction       Decreasing       Increasing       Decreasing       Increasing      The graph of and the corresponding phase line for .      f(y)=(y+2)*(y-1)*(y-3)        -2    1    3                  y     -2    1    3                    Notice that we have constructed the phase line without constructing a slope field or determining expressions for the nonconstant solutions.  Further, notice the relationship between the graph of the rate function and the phase line.  Where the graph of lies above its horizontal axis, the phase line contains upward arrows. Where the graph of lies below its horizontal axis, the phase line contains downward arrows.     The graph of the rate function is not the graph of a solution to the differential equation.  The graph of describes the relationship between the value of the dependent variable and its rate of change.  A solution curve, on the other hand, describes how the dependent variable changes as a function of the independent variable.     Classifying Equilibrium Solutions  Equilibrium solutions provide more than examples of constant solutions to a differential equation.  They also provide a means of organizing the behavior of nearby nonconstant solutions.  For example, suppose that a system is initially at an equilibrium value and that a small disturbance changes the value of the dependent variable.  We might ask whether the system returns toward its original equilibrium value or moves farther away from it.  The phase line provides a graphical means of investigating this question.   Source\/Sink\/Node  source  sink  node  semistable equilibrium   Suppose that is an isolated equilibrium point of an autonomous differential equation.  The equilibrium solution is said to be a source if sufficiently nearby nonconstant solutions move away from the equilibrium value on both sides as the independent variable increases.  The equilibrium solution is said to be a sink if sufficiently nearby nonconstant solutions move toward the equilibrium value on both sides.  The equilibrium solution is said to be a node , or a semistable equilibrium , if sufficiently nearby nonconstant solutions move toward the equilibrium value on one side and away from it on the other.     The four possible local phase-line patterns associated with an isolated equilibrium point.         c     Source      c     Sink      c     Node      c     Node              Notice in that the classification of an equilibrium point depends on the directions of the arrows immediately above and below that point.  Consequently, we do not need to know the behavior of solutions far away from an equilibrium point in order to classify it.   The classifications of source, sink, and node are local classifications.  Under the usual continuity and uniqueness assumptions, a sink is an asymptotically stable equilibrium because sufficiently nearby solutions remain nearby and approach the equilibrium value.  A source is unstable because arbitrarily small disturbances can produce solutions that move away from the equilibrium value.  A semistable equilibrium attracts solutions from one side and repels solutions from the other. It is therefore not stable with respect to arbitrary sufficiently small disturbances from both sides.  The term node will have a different geometric meaning when we investigate systems of differential equations in Module SD.    Classifying the Logistic Equilibria   Consider again the differential equation From , we see that the arrows immediately above and below zero point away from zero.  Consequently, the equilibrium solution is a source.  On the other hand, the arrows immediately above and below five point toward five. Consequently, the equilibrium solution is a sink.   Investigating the behavior of logistic solutions corresponding to different initial values.    In , select different nonnegative initial values.  In particular, compare solutions beginning slightly above and slightly below five.  How does changing the initial value influence the behavior of the solution?  Next, compare the constant solution beginning at zero with solutions beginning at small positive values.  Although these initial values are close together, their corresponding solutions exhibit substantially different long-term behavior.     Investigating a Semistable Equilibrium   Consider the differential equation The only equilibrium point is zero.  Since whenever , solutions increase both above and below the equilibrium value.  Consequently, solutions beginning below zero move toward zero, whereas solutions beginning above zero move away from zero.   The slope field and phase line for . The equilibrium solution is semistable.      f(x,y)=y^2  g1(x)=-1\/(1+x)  g2(x)=-2\/(1+2*x)  g3(x)=0.5\/(1-0.5*x)  g4(x)=1\/(1-x)                               y    0                Thus, the equilibrium solution exhibits both source and sink behavior. It is a semistable equilibrium.      Classifying Equilibria Using the Rate Function  Thus far, we have classified equilibrium solutions by determining the signs of the rate function on either side of an equilibrium point.  However, recall from differential calculus that the derivative of a function provides information about its local behavior.  Suppose that is an equilibrium point of the differential equation Then .  If , then the graph of crosses its horizontal axis from below to above at .  Consequently, the rate function is negative immediately below and positive immediately above .  The corresponding arrows on the phase line point away from the equilibrium value.  Similarly, if , then the graph of crosses its horizontal axis from above to below, and the corresponding arrows point toward the equilibrium value.   Derivative Test for Equilibrium Solutions   Suppose that is continuously differentiable near an equilibrium point of the autonomous differential equation    If , then the equilibrium solution is a source.    If , then the equilibrium solution is a sink.    If , then the test is inconclusive.        Applying the Derivative Test   Consider the differential equation The equilibrium points are zero and five.  Letting we obtain Consequently, so the equilibrium solution is a source.  Similarly, so the equilibrium solution is a sink.     When the Derivative Test Is Inconclusive   Consider the three differential equations Each differential equation has an equilibrium point at zero.  Further, the derivative of each corresponding rate function is zero at that equilibrium point.  Consequently, the derivative test is inconclusive in all three cases.   Three rate functions having a horizontal tangent at their equilibrium point but producing different phase-line behavior.     f(y)=y^3  g(y)=-y^3  h(y)=y^2         f(y)=y^3   Source         f(y)=-y^3   Sink         f(y)=y^2   Semistable           Nevertheless, examining the signs of the rate functions shows that   For , the equilibrium solution is a source.    For , the equilibrium solution is a sink.    For , the equilibrium solution is semistable.        The derivative test provides sufficient conditions for identifying sources and sinks.  However, an equilibrium point at which may be a source, a sink, or a semistable equilibrium.  Consequently, the sign analysis used to construct a phase line remains the more general method for classifying isolated equilibrium points.     Predicting the Long-Term Behavior of Solutions  In FO4, we investigated the relationship between initial conditions and solution curves.  In particular, we observed that under appropriate conditions, two distinct solution curves cannot intersect.  For autonomous differential equations, this observation has an important consequence.   Equilibrium Solutions as Boundaries   Suppose that is continuously differentiable on an interval and that is an equilibrium point of A nonconstant solution cannot attain the equilibrium value at an input in its interval of existence.    To understand the preceding result, suppose that a nonconstant solution satisfies Since is an equilibrium point, the constant function also satisfies the differential equation and the initial condition .  This would produce two distinct solutions to the same initial value problem, contradicting uniqueness.  Consequently, a nonconstant solution cannot cross an equilibrium solution.   Equilibrium solutions therefore partition the possible values of the dependent variable into regions.  Under the assumptions of the preceding theorem, a solution beginning between two consecutive equilibrium values remains between those equilibrium values throughout its interval of existence.  If the rate function is continuously differentiable on an open interval containing both equilibrium values, then such a solution exists for all forward values of the independent variable.    Predicting Limits from a Phase Line   Consider again Its phase line is given in .  Suppose that a solution satisfies the initial condition Since zero lies between the equilibrium values negative two and one, the solution remains between those values.  Further, the phase line indicates that the solution is increasing.  Consequently, the solution is increasing and bounded above by one. It therefore approaches a finite limiting value.  That limiting value must be an equilibrium point. Since one is the only possible equilibrium value in the direction of change, we obtain   Similarly, a solution satisfying is decreasing and bounded below by one. Consequently,    Solution curves for . Solutions beginning between negative two and three approach the equilibrium value one.     f(x,y)=(y+2)*(y-1)*(y-3)                             Notice that the equilibrium solution is a sink.  In fact, every solution beginning in the interval approaches this equilibrium value as .     Basin of Attraction  basin of attraction   The basin of attraction of an equilibrium point is the collection of initial values for which the corresponding solutions exist for all forward values of the independent variable and approach as the independent variable tends to infinity.      For the differential equation the basin of attraction of the equilibrium point is   The endpoints of this interval are not included because solutions beginning at negative two or three remain at their respective equilibrium values.  For the logistic differential equation the basin of attraction of the equilibrium point is      Suppose that a solution to exists for all sufficiently large values of and satisfies If is continuous at , then   Indeed, if were nonzero, continuity would imply that the derivative eventually remained bounded away from zero. The solution could not then approach a finite limiting value.  Thus, finite limiting values of solutions to continuous autonomous differential equations must be equilibrium values, provided those limiting values lie in the domain of the rate function.    Unbounded Behavior and Finite-Time Blow-Up   Consider the initial value problem From the phase line in , we know that the solution increases away from the equilibrium value zero.  However, the phase line does not tell us how quickly the solution increases.  Using separation of variables, we obtain Applying the initial condition gives   The maximal interval of existence containing the initial input is Further,   Thus, the solution becomes unbounded as the independent variable approaches a finite value.  This phenomenon is called finite-time blow-up .     Consider the differential equations Both differential equations have the same phase line: zero is an equilibrium point, positive solutions increase, and negative solutions decrease.  However, their solutions exhibit different behavior with respect to their intervals of existence.   The solutions to and satisfying . The equations have identical phase lines but different intervals of existence.     f(x)=exp(x)  g(x)=1\/sqrt(1-2*x)          y=e^x    y=\\frac{1}{\\sqrt{1-2x}}    x=\\frac12              The solution to satisfying is which exists for all real values of .  The solution to satisfying is whose maximal interval of existence is   Consequently, a phase line provides information about the direction of change of solutions but does not, by itself, determine their intervals of existence.      Parameter-Dependent Autonomous Equations  In the preceding examples, the rate function associated with each differential equation was fixed.  However, when using differential equations to model phenomena, the rate function often depends on one or more parameters.  For example, consider the logistic differential equation where and are positive constants.  Changing the value of influences the magnitude of the rate of change without changing the equilibrium values or the directions of change between them.  Changing the value of , however, changes the location of one of the equilibrium points.  More generally, changing a parameter may change the number of equilibrium solutions or the classifications of those equilibrium solutions.   Investigating a Family of Autonomous Equations   Consider the family of differential equations where is a real parameter.  To determine the equilibrium solutions, we solve Notice that is an equilibrium point for every value of .  Additional equilibrium points must satisfy Consequently, the number of equilibrium points depends on the sign of .   Investigating how the parameter influences the rate function and its zeros.    In , vary the parameter .  Observe how the number of zeros of the rate function changes as passes through zero.  Further, observe how the rate function changes sign near the equilibrium point at zero.    We can analyze the family of differential equations by considering three cases.   Case 1: Negative Parameter Values   Suppose that . Since the equation has no real solutions, zero is the only equilibrium point.  Further, since for every real value of , the sign of is determined by the sign of .  Consequently, negative solutions decrease and positive solutions increase. The equilibrium solution is a source.     Case 2: The Parameter Value Zero   Suppose that . The differential equation becomes Again, zero is the only equilibrium point.  Negative solutions decrease and positive solutions increase. Consequently, the equilibrium solution remains a source.  Notice that although the equilibrium solution is not semistable.     Case 3: Positive Parameter Values   Suppose that . The equation now has three distinct real solutions:   We can classify these equilibrium points using the derivative test.  Since we obtain Evaluating at zero gives Consequently, zero is now a sink.  Evaluating at the remaining equilibrium points gives Consequently, both and are sources.     Phase lines for corresponding to five different parameter values.     a=sqrt(2)      \\mu=-2     0         \\mu=-1     0         \\mu=0     0         \\mu=1     -1    0    1           \\mu=2     -\\sqrt{2}    0    \\sqrt{2}                    Notice in that the qualitative structure of the differential equation changes as the parameter passes through zero.  For negative parameter values, the differential equation has one equilibrium solution, which is a source.  For positive parameter values, the differential equation has three equilibrium solutions: two sources and one sink.   Bifurcation  bifurcation   A bifurcation is a qualitative change in the behavior of a parameter-dependent differential equation as a parameter passes through a particular value.  Such a change may involve the creation or disappearance of equilibrium solutions or a change in their stability.  A parameter value at which such a change occurs is called a bifurcation value .    For the family of differential equations the bifurcation value is .  We can represent the equilibrium points associated with different parameter values in a coordinate plane whose horizontal axis represents the parameter and whose vertical axis represents the equilibrium value.   Bifurcation Diagram  bifurcation diagram   A bifurcation diagram is a graphical representation of the equilibrium values of a parameter-dependent autonomous differential equation as functions or relations of the parameter.  Different line styles may be used to distinguish attracting and repelling equilibrium branches.     The bifurcation diagram for . Solid curves represent sinks, and dashed curves represent sources.     f(x)=sqrt(x)  g(x)=-sqrt(x)                y=\\sqrt{\\mu}    y=-\\sqrt{\\mu}    y=0               Notice that the bifurcation diagram represents the equilibrium points determined by The horizontal branch corresponds to the equilibrium point , which exists for every parameter value.  The two remaining branches correspond to the equilibrium points which exist only when and are distinct from zero when .  The change in line style along the horizontal branch indicates the change in classification of the equilibrium solution .   A bifurcation diagram is not a graph of a solution to a differential equation.  Rather, it describes how the equilibrium points and their classifications depend on a parameter.  Consequently, it summarizes information associated with an entire family of autonomous differential equations.     Synthesizing Qualitative Information  Throughout this section, we have encountered several representations of autonomous differential equations.  Each representation provides information about the relationship between the dependent variable and its rate of change.   Representations of Autonomous Differential Equations    Representation  Information Communicated    Differential equation  The relationship between the dependent variable and its rate of change.    Rate function  The sign and magnitude of the rate of change at each value of the dependent variable.    Slope field  The slopes of solution curves at points in the coordinate plane.    Phase line  Equilibrium values and the directions of change of solutions.    Solution curve  The behavior of an individual solution as the independent variable changes.    Bifurcation diagram  Changes in equilibrium values and their stability as a parameter varies.       For each differential equation below, determine the equilibrium solutions, construct a phase line, and classify each equilibrium solution as a source, sink, or node.                              Consider the differential equation    Determine the equilibrium solutions.    Construct a phase line and classify the equilibrium solutions.    Determine the limiting behavior of solutions satisfying and .    Determine the basin of attraction of each sink.    Explain what can and cannot be concluded from the phase line about a solution satisfying .         Consider the family of differential equations    Determine the equilibrium points when .    Determine the equilibrium points when .    Determine the equilibrium points when .    Construct a phase line corresponding to each case.    Classify each equilibrium solution.    Identify the bifurcation value and sketch the bifurcation diagram.         Construct an autonomous differential equation exhibiting each of the following characteristics.   Exactly one equilibrium solution, which is a sink.    Exactly one equilibrium solution, which is a source.    Exactly one equilibrium solution, which is semistable.    Exactly three equilibrium solutions, two of which are sinks.    No equilibrium solutions, with every solution decreasing.        Understanding Autonomous Differential Equations  The following ideas are particularly important when investigating autonomous differential equations.   An autonomous differential equation describes a rate of change that depends only on the dependent variable.    Equilibrium solutions are constant functions corresponding to zeros of the rate function.    A phase line represents equilibrium points and the directions of change of solutions.    The directions of change near an equilibrium point determine whether it is a source, sink, or semistable equilibrium.    Under appropriate uniqueness assumptions, equilibrium solutions act as boundaries that nonconstant solutions cannot cross.    Phase lines can help us determine the limiting behavior of solutions, but do not independently determine their intervals of existence.    Changing a parameter may change the number, location, or stability of equilibrium solutions.      In this section, we have investigated how the structure of an autonomous differential equation determines the qualitative behavior of its solutions.  These ideas are particularly useful when differential equations are used to model physical, biological, and other phenomena.  Equilibrium solutions may represent steady temperatures, population capacities, chemical concentrations, or other states in which a quantity remains unchanged.  Further, the classification of equilibrium solutions can help us understand how a system responds to disturbances from those states.  In FO6, we will investigate how differential equations can be developed from descriptions of phenomena and how both quantitative and qualitative analysis can help us understand the resulting models.   "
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
  "body": " Autonomous Equation  autonomous equation   A first-order differential equation is said to be autonomous if it can be written in the form That is, the rate of change of the dependent variable depends only on the value of the dependent variable and not explicitly on the independent variable.   "
},
{
  "id": "sec-autonomous-equations-3",
  "level": "2",
  "url": "fo5.html#sec-autonomous-equations-3",
  "type": "Example",
  "number": "1.5.2",
  "title": "Identifying Autonomous Differential Equations.",
  "body": " Identifying Autonomous Differential Equations   Consider the differential equations Each of these differential equations is autonomous because the expression on the right-hand side depends only on the dependent variable.  On the other hand, the differential equations are not autonomous because the expressions on the right-hand sides depend explicitly on the independent variable.   "
},
{
  "id": "sec-autonomous-equations-4",
  "level": "2",
  "url": "fo5.html#sec-autonomous-equations-4",
  "type": "Remark",
  "number": "1.5.3",
  "title": "",
  "body": " The classification of a differential equation as autonomous is distinct from its classification as linear or nonlinear.  For example, the differential equation is both linear and autonomous, whereas the differential equation is nonlinear and autonomous.  Consequently, determining whether a differential equation is autonomous provides information about its structure that is not captured by determining whether it is linear or nonlinear.  "
},
{
  "id": "fig-fo5-autonomous-comparison",
  "level": "2",
  "url": "fo5.html#fig-fo5-autonomous-comparison",
  "type": "Figure",
  "number": "1.5.4",
  "title": "",
  "body": " Comparing the slope fields of the nonautonomous equation and the autonomous equation .      f(x,y)=x-y        y'=x-y            f(x,y)=2-y        y'=2-y          "
},
{
  "id": "ex-autonomous-logistic",
  "level": "2",
  "url": "fo5.html#ex-autonomous-logistic",
  "type": "Example",
  "number": "1.5.5",
  "title": "Logistic Growth as an Autonomous Equation.",
  "body": " Logistic Growth as an Autonomous Equation   Consider the differential equation This differential equation is of the form associated with logistic growth.  Since the differential equation is autonomous, the rate of change of depends only on the current value of .  Before determining an expression for a solution, let us investigate the rates of change prescribed by the differential equation.   Selected Rates of Change for       Behavior      Decreasing      Zero rate of change      Increasing      Increasing      Zero rate of change      Decreasing     Notice that the sign of the rate of change depends on the position of relative to zero and five.  Using separation of variables, we can determine the nonconstant solutions where is a nonzero constant and the solution is defined on an interval on which the denominator is nonzero.  The differential equation also admits the constant solutions    The slope field of together with several solution curves.     f(x,y)=0.1*y*(5-y)  sol(x,b)=5*b\/(b+(5-b)*exp(-0.5*x))  g1(x)=sol(x,0.5)  g2(x)=sol(x,1.5)  g3(x)=sol(x,3)  g4(x)=sol(x,6)  g5(x)=sol(x,7)  g6(x)=sol(x,-0.5)                             Notice in that the constant solution curves separate the plane into three regions.  Solutions beginning between zero and five increase toward five, whereas solutions beginning above five decrease toward five.  Solutions beginning below zero decrease away from zero.  If the differential equation describes the growth of a population, then the value represents the carrying capacity of the system. Negative values of , although mathematically meaningful, would not be meaningful in that population context.   "
},
{
  "id": "sec-autonomous-equations-14",
  "level": "2",
  "url": "fo5.html#sec-autonomous-equations-14",
  "type": "Remark",
  "number": "1.5.8",
  "title": "",
  "body": " Although the explicit solution allows us to verify the behavior observed in the slope field, much of this behavior can be determined directly from the differential equation.  In particular, the sign of tells us whether solutions increase or decrease.  Further, the values at which identify constant solutions that organize the behavior of the nonconstant solutions.  "
},
{
  "id": "def-equilibrium-solution",
  "level": "2",
  "url": "fo5.html#def-equilibrium-solution",
  "type": "Definition",
  "number": "1.5.9",
  "title": "Equilibrium Solution.",
  "body": " Equilibrium Solution  equilibrium solution  equilibrium point   Consider an autonomous differential equation of the form If a constant satisfies then the constant function is called an equilibrium solution to the differential equation.  The corresponding value is called an equilibrium point or an equilibrium value .   "
},
{
  "id": "sec-fo5-equilibrium-solutions-7",
  "level": "2",
  "url": "fo5.html#sec-fo5-equilibrium-solutions-7",
  "type": "Remark",
  "number": "1.5.10",
  "title": "",
  "body": " We should distinguish between an equilibrium point and an equilibrium solution.  An equilibrium point is a value of the dependent variable, whereas an equilibrium solution is a constant function taking that value.  For example, for the differential equation the number five is an equilibrium point, while the constant function is an equilibrium solution.  "
},
{
  "id": "sec-fo5-equilibrium-solutions-8",
  "level": "2",
  "url": "fo5.html#sec-fo5-equilibrium-solutions-8",
  "type": "Example",
  "number": "1.5.11",
  "title": "Determining Equilibrium Solutions.",
  "body": " Determining Equilibrium Solutions   Consider the differential equation To determine its equilibrium solutions, we solve The resulting equilibrium points are Consequently, the equilibrium solutions are the constant functions   Notice that we have determined three solutions to the differential equation without using separation of variables or the Laplace transform.   "
},
{
  "id": "sec-fo5-equilibrium-solutions-9",
  "level": "2",
  "url": "fo5.html#sec-fo5-equilibrium-solutions-9",
  "type": "Example",
  "number": "1.5.12",
  "title": "Equations without Equilibrium Solutions.",
  "body": " Equations without Equilibrium Solutions   Consider the autonomous differential equation An equilibrium point would satisfy Since this equation has no real solutions, the differential equation has no real equilibrium solutions.  Further, since for every real value of , every real solution is increasing throughout its interval of existence.   "
},
{
  "id": "sec-fo5-equilibrium-solutions-10",
  "level": "2",
  "url": "fo5.html#sec-fo5-equilibrium-solutions-10",
  "type": "Remark",
  "number": "1.5.13",
  "title": "",
  "body": " An autonomous differential equation need not have an equilibrium solution.  It may have no equilibrium solutions, finitely many equilibrium solutions, or infinitely many equilibrium solutions.  For example, the differential equation has an equilibrium solution corresponding to every integer multiple of .  "
},
{
  "id": "def-phase-line",
  "level": "2",
  "url": "fo5.html#def-phase-line",
  "type": "Definition",
  "number": "1.5.14",
  "title": "Phase Line\/Phase Diagram.",
  "body": " Phase Line\/Phase Diagram  phase line  phase diagram   A phase line , also called a phase diagram in the context of a scalar autonomous differential equation, is a one-dimensional graphical representation of the direction of change of solutions to   Equilibrium points are marked on the line, and arrows indicate whether the dependent variable increases or decreases between equilibrium points.   "
},
{
  "id": "fo7-phase-line",
  "level": "2",
  "url": "fo5.html#fo7-phase-line",
  "type": "Figure",
  "number": "1.5.15",
  "title": "",
  "body": " The phase line associated with .        y    0    5         y'\\lt 0    y'\\gt 0    y'\\lt 0            "
},
{
  "id": "sec-fo5-phase-lines-11",
  "level": "2",
  "url": "fo5.html#sec-fo5-phase-lines-11",
  "type": "Remark",
  "number": "1.5.16",
  "title": "",
  "body": " The arrows on a phase line describe the direction in which the dependent variable changes as the independent variable increases.  They do not describe the magnitude of the rate of change.  Consequently, a phase line is a simpler representation than a slope field, but it does not retain all of the information contained in the slope field.  "
},
{
  "id": "sec-fo5-phase-lines-12",
  "level": "2",
  "url": "fo5.html#sec-fo5-phase-lines-12",
  "type": "Remark",
  "number": "1.5.17",
  "title": "",
  "body": " A phase line can be drawn vertically or horizontally.  When drawn vertically, upward arrows indicate increasing behavior and downward arrows indicate decreasing behavior.  When drawn horizontally, rightward arrows indicate increasing behavior and leftward arrows indicate decreasing behavior.  In these notes, we will generally draw phase lines vertically so that their orientation agrees with the dependent-variable axis of a slope field.  "
},
{
  "id": "sec-fo5-phase-lines-14",
  "level": "2",
  "url": "fo5.html#sec-fo5-phase-lines-14",
  "type": "Remark",
  "number": "1.5.18",
  "title": "",
  "body": " Continuity is important in the preceding process.  If is continuous and has no zeros on an interval, then the Intermediate Value Theorem guarantees that cannot change signs on that interval.  Consequently, evaluating at one point in such an interval is sufficient to determine its sign throughout the interval.  "
},
{
  "id": "sec-fo5-phase-lines-15",
  "level": "2",
  "url": "fo5.html#sec-fo5-phase-lines-15",
  "type": "Example",
  "number": "1.5.19",
  "title": "Constructing a Phase Line Algebraically.",
  "body": " Constructing a Phase Line Algebraically   Consider the differential equation We previously determined the equilibrium points These equilibrium points partition the real number line into four intervals.  Since the function is continuous, we can determine its sign on each interval by evaluating it at a representative value.   Sign Analysis for     Interval  Test Value   Direction       Decreasing       Increasing       Decreasing       Increasing      The graph of and the corresponding phase line for .      f(y)=(y+2)*(y-1)*(y-3)        -2    1    3                  y     -2    1    3                    Notice that we have constructed the phase line without constructing a slope field or determining expressions for the nonconstant solutions.  Further, notice the relationship between the graph of the rate function and the phase line.  Where the graph of lies above its horizontal axis, the phase line contains upward arrows. Where the graph of lies below its horizontal axis, the phase line contains downward arrows.   "
},
{
  "id": "sec-fo5-phase-lines-16",
  "level": "2",
  "url": "fo5.html#sec-fo5-phase-lines-16",
  "type": "Remark",
  "number": "1.5.22",
  "title": "",
  "body": " The graph of the rate function is not the graph of a solution to the differential equation.  The graph of describes the relationship between the value of the dependent variable and its rate of change.  A solution curve, on the other hand, describes how the dependent variable changes as a function of the independent variable.  "
},
{
  "id": "def-equilibrium-source-sink-node",
  "level": "2",
  "url": "fo5.html#def-equilibrium-source-sink-node",
  "type": "Definition",
  "number": "1.5.23",
  "title": "Source\/Sink\/Node.",
  "body": " Source\/Sink\/Node  source  sink  node  semistable equilibrium   Suppose that is an isolated equilibrium point of an autonomous differential equation.  The equilibrium solution is said to be a source if sufficiently nearby nonconstant solutions move away from the equilibrium value on both sides as the independent variable increases.  The equilibrium solution is said to be a sink if sufficiently nearby nonconstant solutions move toward the equilibrium value on both sides.  The equilibrium solution is said to be a node , or a semistable equilibrium , if sufficiently nearby nonconstant solutions move toward the equilibrium value on one side and away from it on the other.   "
},
{
  "id": "fig-fo5-equilibrium-types",
  "level": "2",
  "url": "fo5.html#fig-fo5-equilibrium-types",
  "type": "Figure",
  "number": "1.5.24",
  "title": "",
  "body": " The four possible local phase-line patterns associated with an isolated equilibrium point.         c     Source      c     Sink      c     Node      c     Node             "
},
{
  "id": "sec-fo5-classifying-equilibria-11",
  "level": "2",
  "url": "fo5.html#sec-fo5-classifying-equilibria-11",
  "type": "Remark",
  "number": "1.5.25",
  "title": "",
  "body": " The classifications of source, sink, and node are local classifications.  Under the usual continuity and uniqueness assumptions, a sink is an asymptotically stable equilibrium because sufficiently nearby solutions remain nearby and approach the equilibrium value.  A source is unstable because arbitrarily small disturbances can produce solutions that move away from the equilibrium value.  A semistable equilibrium attracts solutions from one side and repels solutions from the other. It is therefore not stable with respect to arbitrary sufficiently small disturbances from both sides.  The term node will have a different geometric meaning when we investigate systems of differential equations in Module SD.  "
},
{
  "id": "sec-fo5-classifying-equilibria-12",
  "level": "2",
  "url": "fo5.html#sec-fo5-classifying-equilibria-12",
  "type": "Example",
  "number": "1.5.26",
  "title": "Classifying the Logistic Equilibria.",
  "body": " Classifying the Logistic Equilibria   Consider again the differential equation From , we see that the arrows immediately above and below zero point away from zero.  Consequently, the equilibrium solution is a source.  On the other hand, the arrows immediately above and below five point toward five. Consequently, the equilibrium solution is a sink.   Investigating the behavior of logistic solutions corresponding to different initial values.    In , select different nonnegative initial values.  In particular, compare solutions beginning slightly above and slightly below five.  How does changing the initial value influence the behavior of the solution?  Next, compare the constant solution beginning at zero with solutions beginning at small positive values.  Although these initial values are close together, their corresponding solutions exhibit substantially different long-term behavior.   "
},
{
  "id": "sec-fo5-classifying-equilibria-13",
  "level": "2",
  "url": "fo5.html#sec-fo5-classifying-equilibria-13",
  "type": "Example",
  "number": "1.5.28",
  "title": "Investigating a Semistable Equilibrium.",
  "body": " Investigating a Semistable Equilibrium   Consider the differential equation The only equilibrium point is zero.  Since whenever , solutions increase both above and below the equilibrium value.  Consequently, solutions beginning below zero move toward zero, whereas solutions beginning above zero move away from zero.   The slope field and phase line for . The equilibrium solution is semistable.      f(x,y)=y^2  g1(x)=-1\/(1+x)  g2(x)=-2\/(1+2*x)  g3(x)=0.5\/(1-0.5*x)  g4(x)=1\/(1-x)                               y    0                Thus, the equilibrium solution exhibits both source and sink behavior. It is a semistable equilibrium.   "
},
{
  "id": "thm-fo5-derivative-test",
  "level": "2",
  "url": "fo5.html#thm-fo5-derivative-test",
  "type": "Theorem",
  "number": "1.5.30",
  "title": "Derivative Test for Equilibrium Solutions.",
  "body": " Derivative Test for Equilibrium Solutions   Suppose that is continuously differentiable near an equilibrium point of the autonomous differential equation    If , then the equilibrium solution is a source.    If , then the equilibrium solution is a sink.    If , then the test is inconclusive.      "
},
{
  "id": "sec-fo5-derivative-test-10",
  "level": "2",
  "url": "fo5.html#sec-fo5-derivative-test-10",
  "type": "Example",
  "number": "1.5.31",
  "title": "Applying the Derivative Test.",
  "body": " Applying the Derivative Test   Consider the differential equation The equilibrium points are zero and five.  Letting we obtain Consequently, so the equilibrium solution is a source.  Similarly, so the equilibrium solution is a sink.   "
},
{
  "id": "sec-fo5-derivative-test-11",
  "level": "2",
  "url": "fo5.html#sec-fo5-derivative-test-11",
  "type": "Example",
  "number": "1.5.32",
  "title": "When the Derivative Test Is Inconclusive.",
  "body": " When the Derivative Test Is Inconclusive   Consider the three differential equations Each differential equation has an equilibrium point at zero.  Further, the derivative of each corresponding rate function is zero at that equilibrium point.  Consequently, the derivative test is inconclusive in all three cases.   Three rate functions having a horizontal tangent at their equilibrium point but producing different phase-line behavior.     f(y)=y^3  g(y)=-y^3  h(y)=y^2         f(y)=y^3   Source         f(y)=-y^3   Sink         f(y)=y^2   Semistable           Nevertheless, examining the signs of the rate functions shows that   For , the equilibrium solution is a source.    For , the equilibrium solution is a sink.    For , the equilibrium solution is semistable.      "
},
{
  "id": "sec-fo5-derivative-test-12",
  "level": "2",
  "url": "fo5.html#sec-fo5-derivative-test-12",
  "type": "Remark",
  "number": "1.5.34",
  "title": "",
  "body": " The derivative test provides sufficient conditions for identifying sources and sinks.  However, an equilibrium point at which may be a source, a sink, or a semistable equilibrium.  Consequently, the sign analysis used to construct a phase line remains the more general method for classifying isolated equilibrium points.  "
},
{
  "id": "thm-fo5-equilibrium-boundaries",
  "level": "2",
  "url": "fo5.html#thm-fo5-equilibrium-boundaries",
  "type": "Theorem",
  "number": "1.5.35",
  "title": "Equilibrium Solutions as Boundaries.",
  "body": " Equilibrium Solutions as Boundaries   Suppose that is continuously differentiable on an interval and that is an equilibrium point of A nonconstant solution cannot attain the equilibrium value at an input in its interval of existence.   "
},
{
  "id": "sec-fo5-long-term-behavior-9",
  "level": "2",
  "url": "fo5.html#sec-fo5-long-term-behavior-9",
  "type": "Remark",
  "number": "1.5.36",
  "title": "",
  "body": " Equilibrium solutions therefore partition the possible values of the dependent variable into regions.  Under the assumptions of the preceding theorem, a solution beginning between two consecutive equilibrium values remains between those equilibrium values throughout its interval of existence.  If the rate function is continuously differentiable on an open interval containing both equilibrium values, then such a solution exists for all forward values of the independent variable.  "
},
{
  "id": "sec-fo5-long-term-behavior-10",
  "level": "2",
  "url": "fo5.html#sec-fo5-long-term-behavior-10",
  "type": "Example",
  "number": "1.5.37",
  "title": "Predicting Limits from a Phase Line.",
  "body": " Predicting Limits from a Phase Line   Consider again Its phase line is given in .  Suppose that a solution satisfies the initial condition Since zero lies between the equilibrium values negative two and one, the solution remains between those values.  Further, the phase line indicates that the solution is increasing.  Consequently, the solution is increasing and bounded above by one. It therefore approaches a finite limiting value.  That limiting value must be an equilibrium point. Since one is the only possible equilibrium value in the direction of change, we obtain   Similarly, a solution satisfying is decreasing and bounded below by one. Consequently,    Solution curves for . Solutions beginning between negative two and three approach the equilibrium value one.     f(x,y)=(y+2)*(y-1)*(y-3)                             Notice that the equilibrium solution is a sink.  In fact, every solution beginning in the interval approaches this equilibrium value as .   "
},
{
  "id": "def-fo5-basin-attraction",
  "level": "2",
  "url": "fo5.html#def-fo5-basin-attraction",
  "type": "Definition",
  "number": "1.5.39",
  "title": "Basin of Attraction.",
  "body": " Basin of Attraction  basin of attraction   The basin of attraction of an equilibrium point is the collection of initial values for which the corresponding solutions exist for all forward values of the independent variable and approach as the independent variable tends to infinity.   "
},
{
  "id": "sec-fo5-long-term-behavior-12",
  "level": "2",
  "url": "fo5.html#sec-fo5-long-term-behavior-12",
  "type": "Example",
  "number": "1.5.40",
  "title": "",
  "body": "  For the differential equation the basin of attraction of the equilibrium point is   The endpoints of this interval are not included because solutions beginning at negative two or three remain at their respective equilibrium values.  For the logistic differential equation the basin of attraction of the equilibrium point is    "
},
{
  "id": "sec-fo5-long-term-behavior-13",
  "level": "2",
  "url": "fo5.html#sec-fo5-long-term-behavior-13",
  "type": "Remark",
  "number": "1.5.41",
  "title": "",
  "body": " Suppose that a solution to exists for all sufficiently large values of and satisfies If is continuous at , then   Indeed, if were nonzero, continuity would imply that the derivative eventually remained bounded away from zero. The solution could not then approach a finite limiting value.  Thus, finite limiting values of solutions to continuous autonomous differential equations must be equilibrium values, provided those limiting values lie in the domain of the rate function.  "
},
{
  "id": "sec-fo5-long-term-behavior-14",
  "level": "2",
  "url": "fo5.html#sec-fo5-long-term-behavior-14",
  "type": "Example",
  "number": "1.5.42",
  "title": "Unbounded Behavior and Finite-Time Blow-Up.",
  "body": " Unbounded Behavior and Finite-Time Blow-Up   Consider the initial value problem From the phase line in , we know that the solution increases away from the equilibrium value zero.  However, the phase line does not tell us how quickly the solution increases.  Using separation of variables, we obtain Applying the initial condition gives   The maximal interval of existence containing the initial input is Further,   Thus, the solution becomes unbounded as the independent variable approaches a finite value.  This phenomenon is called finite-time blow-up .   "
},
{
  "id": "sec-fo5-long-term-behavior-15",
  "level": "2",
  "url": "fo5.html#sec-fo5-long-term-behavior-15",
  "type": "Remark",
  "number": "1.5.43",
  "title": "",
  "body": " Consider the differential equations Both differential equations have the same phase line: zero is an equilibrium point, positive solutions increase, and negative solutions decrease.  However, their solutions exhibit different behavior with respect to their intervals of existence.   The solutions to and satisfying . The equations have identical phase lines but different intervals of existence.     f(x)=exp(x)  g(x)=1\/sqrt(1-2*x)          y=e^x    y=\\frac{1}{\\sqrt{1-2x}}    x=\\frac12              The solution to satisfying is which exists for all real values of .  The solution to satisfying is whose maximal interval of existence is   Consequently, a phase line provides information about the direction of change of solutions but does not, by itself, determine their intervals of existence.  "
},
{
  "id": "sec-fo5-parameter-dependent-equations-8",
  "level": "2",
  "url": "fo5.html#sec-fo5-parameter-dependent-equations-8",
  "type": "Example",
  "number": "1.5.45",
  "title": "Investigating a Family of Autonomous Equations.",
  "body": " Investigating a Family of Autonomous Equations   Consider the family of differential equations where is a real parameter.  To determine the equilibrium solutions, we solve Notice that is an equilibrium point for every value of .  Additional equilibrium points must satisfy Consequently, the number of equilibrium points depends on the sign of .   Investigating how the parameter influences the rate function and its zeros.    In , vary the parameter .  Observe how the number of zeros of the rate function changes as passes through zero.  Further, observe how the rate function changes sign near the equilibrium point at zero.   "
},
{
  "id": "sec-fo5-parameter-dependent-equations-10",
  "level": "2",
  "url": "fo5.html#sec-fo5-parameter-dependent-equations-10",
  "type": "Example",
  "number": "1.5.47",
  "title": "Case 1: Negative Parameter Values.",
  "body": " Case 1: Negative Parameter Values   Suppose that . Since the equation has no real solutions, zero is the only equilibrium point.  Further, since for every real value of , the sign of is determined by the sign of .  Consequently, negative solutions decrease and positive solutions increase. The equilibrium solution is a source.   "
},
{
  "id": "sec-fo5-parameter-dependent-equations-11",
  "level": "2",
  "url": "fo5.html#sec-fo5-parameter-dependent-equations-11",
  "type": "Example",
  "number": "1.5.48",
  "title": "Case 2: The Parameter Value Zero.",
  "body": " Case 2: The Parameter Value Zero   Suppose that . The differential equation becomes Again, zero is the only equilibrium point.  Negative solutions decrease and positive solutions increase. Consequently, the equilibrium solution remains a source.  Notice that although the equilibrium solution is not semistable.   "
},
{
  "id": "sec-fo5-parameter-dependent-equations-12",
  "level": "2",
  "url": "fo5.html#sec-fo5-parameter-dependent-equations-12",
  "type": "Example",
  "number": "1.5.49",
  "title": "Case 3: Positive Parameter Values.",
  "body": " Case 3: Positive Parameter Values   Suppose that . The equation now has three distinct real solutions:   We can classify these equilibrium points using the derivative test.  Since we obtain Evaluating at zero gives Consequently, zero is now a sink.  Evaluating at the remaining equilibrium points gives Consequently, both and are sources.   "
},
{
  "id": "fig-fo5-parameter-phase-lines",
  "level": "2",
  "url": "fo5.html#fig-fo5-parameter-phase-lines",
  "type": "Figure",
  "number": "1.5.50",
  "title": "",
  "body": " Phase lines for corresponding to five different parameter values.     a=sqrt(2)      \\mu=-2     0         \\mu=-1     0         \\mu=0     0         \\mu=1     -1    0    1           \\mu=2     -\\sqrt{2}    0    \\sqrt{2}                   "
},
{
  "id": "def-fo5-bifurcation",
  "level": "2",
  "url": "fo5.html#def-fo5-bifurcation",
  "type": "Definition",
  "number": "1.5.51",
  "title": "Bifurcation.",
  "body": " Bifurcation  bifurcation   A bifurcation is a qualitative change in the behavior of a parameter-dependent differential equation as a parameter passes through a particular value.  Such a change may involve the creation or disappearance of equilibrium solutions or a change in their stability.  A parameter value at which such a change occurs is called a bifurcation value .   "
},
{
  "id": "def-fo5-bifurcation-diagram",
  "level": "2",
  "url": "fo5.html#def-fo5-bifurcation-diagram",
  "type": "Definition",
  "number": "1.5.52",
  "title": "Bifurcation Diagram.",
  "body": " Bifurcation Diagram  bifurcation diagram   A bifurcation diagram is a graphical representation of the equilibrium values of a parameter-dependent autonomous differential equation as functions or relations of the parameter.  Different line styles may be used to distinguish attracting and repelling equilibrium branches.   "
},
{
  "id": "fig-fo5-bifurcation-diagram",
  "level": "2",
  "url": "fo5.html#fig-fo5-bifurcation-diagram",
  "type": "Figure",
  "number": "1.5.53",
  "title": "",
  "body": " The bifurcation diagram for . Solid curves represent sinks, and dashed curves represent sources.     f(x)=sqrt(x)  g(x)=-sqrt(x)                y=\\sqrt{\\mu}    y=-\\sqrt{\\mu}    y=0              "
},
{
  "id": "sec-fo5-parameter-dependent-equations-25",
  "level": "2",
  "url": "fo5.html#sec-fo5-parameter-dependent-equations-25",
  "type": "Remark",
  "number": "1.5.54",
  "title": "",
  "body": " A bifurcation diagram is not a graph of a solution to a differential equation.  Rather, it describes how the equilibrium points and their classifications depend on a parameter.  Consequently, it summarizes information associated with an entire family of autonomous differential equations.  "
},
{
  "id": "sec-fo5-synthesis-4",
  "level": "2",
  "url": "fo5.html#sec-fo5-synthesis-4",
  "type": "Table",
  "number": "1.5.55",
  "title": "Representations of Autonomous Differential Equations",
  "body": " Representations of Autonomous Differential Equations    Representation  Information Communicated    Differential equation  The relationship between the dependent variable and its rate of change.    Rate function  The sign and magnitude of the rate of change at each value of the dependent variable.    Slope field  The slopes of solution curves at points in the coordinate plane.    Phase line  Equilibrium values and the directions of change of solutions.    Solution curve  The behavior of an individual solution as the independent variable changes.    Bifurcation diagram  Changes in equilibrium values and their stability as a parameter varies.    "
},
{
  "id": "sec-fo5-synthesis-5",
  "level": "2",
  "url": "fo5.html#sec-fo5-synthesis-5",
  "type": "Checkpoint",
  "number": "1.5.56",
  "title": "",
  "body": "  For each differential equation below, determine the equilibrium solutions, construct a phase line, and classify each equilibrium solution as a source, sink, or node.                           "
},
{
  "id": "sec-fo5-synthesis-6",
  "level": "2",
  "url": "fo5.html#sec-fo5-synthesis-6",
  "type": "Checkpoint",
  "number": "1.5.57",
  "title": "",
  "body": "  Consider the differential equation    Determine the equilibrium solutions.    Construct a phase line and classify the equilibrium solutions.    Determine the limiting behavior of solutions satisfying and .    Determine the basin of attraction of each sink.    Explain what can and cannot be concluded from the phase line about a solution satisfying .      "
},
{
  "id": "sec-fo5-synthesis-7",
  "level": "2",
  "url": "fo5.html#sec-fo5-synthesis-7",
  "type": "Checkpoint",
  "number": "1.5.58",
  "title": "",
  "body": "  Consider the family of differential equations    Determine the equilibrium points when .    Determine the equilibrium points when .    Determine the equilibrium points when .    Construct a phase line corresponding to each case.    Classify each equilibrium solution.    Identify the bifurcation value and sketch the bifurcation diagram.      "
},
{
  "id": "sec-fo5-synthesis-8",
  "level": "2",
  "url": "fo5.html#sec-fo5-synthesis-8",
  "type": "Checkpoint",
  "number": "1.5.59",
  "title": "",
  "body": "  Construct an autonomous differential equation exhibiting each of the following characteristics.   Exactly one equilibrium solution, which is a sink.    Exactly one equilibrium solution, which is a source.    Exactly one equilibrium solution, which is semistable.    Exactly three equilibrium solutions, two of which are sinks.    No equilibrium solutions, with every solution decreasing.      "
},
{
  "id": "fo6",
  "level": "1",
  "url": "fo6.html",
  "type": "Section",
  "number": "1.6",
  "title": "FO6: Applications of First-Order Differential Equations",
  "body": " FO6: Applications of First-Order Differential Equations     I can solve applied problems resulting from first-order differential equations.      Throughout this module, we have investigated differential equations as mathematical descriptions of relationships between quantities and their rates of change.  We have developed techniques for determining solutions to differential equations, as well as techniques for investigating the behavior of solutions without explicitly determining them.  In many applications, however, we are not initially presented with a differential equation. Instead, we are presented with a situation involving quantities that change.  Our task is to identify the relevant quantities, describe the relationships between them, and express those relationships mathematically.  The resulting differential equation provides a mathematical model through which we can investigate the original situation.    Mathematical Modeling  Suppose we wish to investigate the amount of a substance contained within a particular region.  We might be interested in the amount of water in a reservoir, the amount of medication in a person's bloodstream, or the amount of money in a bank account.  Although these situations involve different quantities, they share a common mathematical structure: the amount of something changes as a consequence of processes that increase or decrease that amount.    A mathematical model is a mathematical representation of a situation constructed using assumptions about the quantities and relationships involved in that situation.    Constructing a mathematical model requires us to decide which characteristics of a situation are important to our investigation and which characteristics can reasonably be neglected.  Consequently, two mathematical models of the same situation may differ because they are constructed using different assumptions.   The mathematical modeling process.          Physical Situation  Identify relevant quantities  Mathematical Assumptions  Describe relationships  Differential Equation  Express relationships between rates  Mathematical Analysis  Solve or investigate qualitatively  Interpretation  Evaluate conclusions in context                       When constructing and investigating a model involving a differential equation, we will generally consider the following questions.     What quantities are involved, and which quantities change?    What assumptions are we making about the relationships between those quantities?    How can we express those relationships using a differential equation?    What additional information, such as an initial condition, is available?    What can we determine about the solutions to the differential equation?    What do our mathematical conclusions tell us about the original situation?     The final question is particularly important. A function may satisfy a differential equation without providing a physically meaningful description of the situation for every value of its independent variable.   The Balance Principle  Let represent the amount of some quantity at time .  Suppose the quantity is increasing through some process at a rate and decreasing through another process at a rate .  Over a sufficiently short time interval of length , the change in the quantity is approximately   Dividing by and taking the limit as , we obtain     The balance principle expresses the rate of change of a quantity as the difference between the total rate at which the quantity is added and the total rate at which the quantity is removed:     The rates appearing in a balance equation may be constants, functions of time, functions of the quantity itself, or combinations of these.  Determining appropriate expressions for these rates is often the most important step in constructing a differential equation.   Identifying Rates of Change  Water enters a reservoir at a rate of 12 liters per minute and leaves at a rate of 8 liters per minute.  Let represent the volume of water in the reservoir, measured in liters.  Applying the balance principle gives   If the reservoir initially contains 100 liters, then the corresponding initial value problem is   Integrating and applying the initial condition gives   If the reservoir has a capacity of 200 liters, the model predicts that the reservoir becomes full when   Although the function is defined for every real number, the model constructed here is only appropriate for , assuming that no additional process has been introduced to account for overflowing water.    The units of the quantities appearing in a differential equation provide an important means of checking the consistency of a model.  If is measured in kilograms and is measured in minutes, then every term in an equation describing must have units of kilograms per minute.  Consistent units do not guarantee that a model is correct, but inconsistent units indicate that something in the construction of the model needs to be reconsidered.      Mixing Problems  Suppose a tank contains a solution consisting of a substance dissolved in a liquid.  Additional solution enters the tank while some of the solution already in the tank leaves.  We wish to determine how the amount of the dissolved substance changes over time.   A mixing tank with an inflow and an outflow.               Inflow   r_{in},C_{in}      Outflow   r_{out}          V(t)    x(t)    C_{out}=\\frac{x(t)}{V(t)}              We will make the following assumptions.     The solution in the tank is well stirred, so its concentration is uniform throughout the tank.    The dissolved substance is neither created nor destroyed within the tank.    The rates of inflow and outflow are constant.    The concentration of the incoming solution is constant.     Introduce the following quantities.   Quantities in a Mixing Model    Symbol  Meaning  Example Units     Amount of dissolved substance  kg     Volume of solution  L     Volumetric inflow rate  L\/min     Volumetric outflow rate  L\/min     Inflow concentration  kg\/L     Outflow concentration  kg\/L     Notice that the rate at which liquid enters the tank is not the same as the rate at which the dissolved substance enters the tank.  Multiplying the volumetric inflow rate by the concentration of the incoming solution gives   Similarly,   Applying the balance principle to the dissolved substance gives   Because the solution is well stirred, the concentration of the outgoing solution is the same as the concentration within the tank:   Applying the balance principle to the volume of solution gives   If the initial volume is , then     Under the assumptions described above, the amount of dissolved substance in a mixing tank satisfies   The model applies while the volume of solution is positive and does not exceed the capacity of the tank.     Mixing with Constant Volume  Suppose solution enters and leaves the tank at the same volumetric rate .  The volume of solution remains constant, so .  Our mixing equation becomes   This differential equation is both separable and linear. It is also autonomous.  Before determining its solutions, we can use the techniques of to investigate their behavior.  The equilibrium solution is   When , we have . When , we have .  Thus, the equilibrium solution is a sink. Regardless of the initial amount of dissolved substance, the concentration tends toward the concentration of the incoming solution.   A Constant-Volume Mixing Tank  A tank contains 100 liters of solution in which 5 kilograms of salt are dissolved. Brine containing 0.2 kilograms of salt per liter enters the tank at a rate of 4 liters per minute.  The well-stirred solution leaves the tank at the same rate.  Determine the amount of salt in the tank at time .  Let denote the amount of salt in kilograms after minutes.  Salt enters the tank at a rate of kilograms per minute.  Salt leaves the tank at a rate of kilograms per minute.  Consequently, the initial value problem is   Notice that the equilibrium amount of salt is 20 kilograms.  Because the initial amount is less than 20 kilograms, we expect the amount of salt to increase toward 20 kilograms.  To determine the solution, we can use separation of variables.  Rewrite the equation as   For nonconstant solutions, separating variables and integrating gives   Allowing also recovers the equilibrium solution.  Applying the initial condition gives   Therefore,   As expected,   The concentration of salt in the tank consequently approaches kilograms per liter, the concentration of the incoming brine.    Investigating how the initial amount of salt influences a constant-volume mixing model.    Use the interactive above to investigate what happens when the initial amount of salt is greater than, less than, or equal to 20 kilograms.  Although changing the initial amount changes the particular solution, it does not change the equilibrium solution.   We could also solve the preceding initial value problem using the Laplace transform.  Applying the transform gives   Applying the inverse Laplace transform recovers   The two techniques provide different mathematical routes to the same solution.     Mixing with Variable Volume  When the rates of inflow and outflow differ, the volume of solution in the tank changes.  Consequently, the coefficient of in the mixing equation depends on time.  The resulting equation remains linear, but it is generally neither autonomous nor separable in its original form.  We can sometimes simplify the problem by reconsidering which quantity we wish to investigate.  Rather than directly investigating the amount of dissolved substance, suppose we investigate its concentration.  Let denote the concentration of the solution in the tank.  Equivalently,   Differentiating with respect to time using the product rule gives   Recall that and   Substituting these expressions gives     Under the assumptions of the mixing model, the concentration satisfies   This differential equation is separable wherever the volume is positive.    The change from amount to concentration has transformed a variable-coefficient linear equation into a separable equation.  This illustrates another instance in which changing the mathematical representation of a problem can make it easier to solve.   A Tank with Increasing Volume  A 100-liter tank contains 10 kilograms of salt dissolved in 60 liters of solution. Brine containing 0.1 kilograms of salt per liter enters at a rate of 5 liters per minute.  The well-stirred solution leaves at a rate of 3 liters per minute.  How much salt is in the tank when the tank becomes full?  The volume of solution satisfies   Thus, the tank becomes full when   Applying the mixing model directly to the amount of salt gives   Instead of solving this equation directly, consider the concentration   By , the concentration satisfies   The initial concentration is   Separating variables and integrating gives   Applying the initial condition gives   Therefore, the concentration is   Recovering the amount of salt gives   Evaluating at gives   There are approximately 11.86 kilograms of salt in the tank when the tank becomes full.    The volume, amount of salt, and concentration in the variable-volume mixing example.     V(t)=60+2*t  S(t)=(60+2*t)\/10+240*sqrt(60)\/(60+2*t)^(3\/2)  C(t)=0.1+240*sqrt(60)\/(60+2*t)^(5\/2)         Volume (L)         Salt (kg)         Concentration (kg\/L)           The preceding example illustrates an important distinction between amount and concentration.  The amount of salt increases from 10 kilograms to approximately 11.86 kilograms, while the concentration decreases from approximately 0.167 kilograms per liter to approximately 0.119 kilograms per liter.  These observations are not contradictory. The volume of solution is increasing sufficiently quickly that the amount of salt per unit volume decreases even though the total amount of salt increases.   Although the concentration function is mathematically defined for all , the tank becomes full after 20 minutes.  Predicting the behavior of the system after that time would require us to reconsider the assumptions of the model.       A tank contains 200 liters of solution in which 8 kilograms of salt are dissolved. Brine containing 0.1 kilograms of salt per liter enters at a rate of 5 liters per minute. The well-stirred solution leaves at the same rate.     Construct an initial value problem describing the amount of salt in the tank.    Determine and classify the equilibrium solution.    Solve the initial value problem.    Determine the amount of salt after 30 minutes.    Interpret the limiting concentration.         A tank with a capacity of 150 liters initially contains 100 liters of solution and 20 kilograms of salt. Pure water enters at a rate of 6 liters per minute, and the well-stirred solution leaves at a rate of 4 liters per minute.     Determine the volume of solution at time .    Construct a differential equation describing the concentration of salt.    Determine the concentration as a function of time.    Determine the amount of salt when the tank becomes full.         Explain why the assumption that the solution is well stirred is necessary in constructing our mixing model.  Which expression in the model would need to be reconsidered if this assumption were not appropriate?       Financial Applications  Financial situations provide another setting in which the balance principle can be used to construct differential equations.  In these models, the quantity of interest is generally an amount of money, and its rate of change depends on interest, deposits, withdrawals, or repayments.   Continuously Compounded Interest  Suppose an amount of money is deposited in an account that pays interest continuously at a constant proportional rate .  Let represent the balance of the account at time .  Over a short interval of time, the increase in the account balance is approximately   Dividing by and taking the limit gives   Notice that this is the same mathematical model as the exponential growth model developed in .  The interpretation of the quantities has changed, but the mathematical relationship between the quantity and its rate of change has not.  If the initial account balance is , then    Continuous Compounding  Suppose 2000 dollars is deposited into an account earning interest continuously at an annual rate of 4 percent.  Determine the account balance after 10 years and determine how long it takes for the balance to double.  The corresponding initial value problem is   Its solution is   After 10 years,   To determine the doubling time, solve   Under the assumptions of the model, the account balance doubles after approximately 17.33 years.     Continuous Deposits and Withdrawals  Suppose that, in addition to earning interest, money is deposited into an account at a constant rate .  The rate of change of the account balance now has two contributions:   The term represents the rate at which interest is earned, while represents the rate at which money is deposited.  If , the solution satisfying is   Equivalently, we can express the solution as   The first term represents the contribution of the initial deposit, while the second represents the accumulated contribution of subsequent deposits and the interest earned on those deposits.  This is another example of the decomposition of a solution into contributions from its initial condition and its forcing term, as discussed in .   Accumulating Savings  Suppose an account initially contains 1000 dollars, earns interest continuously at an annual rate of 5 percent, and receives additional deposits at a continuous rate of 1200 dollars per year.  The corresponding initial value problem is   Using the preceding solution formula,   After 10 years, the balance is     Continuous deposits provide an idealized model of regularly depositing money into an account.  Actual deposits generally occur at discrete times. The appropriateness of a continuous model depends on the purpose of the investigation.     Loan Repayment  Suppose represents the outstanding balance of a loan at time .  Assume that interest accrues continuously at a constant proportional rate and that repayments are made continuously at a constant rate .  Interest increases the outstanding balance, while repayments decrease it.  Applying the balance principle gives   If the initial loan amount is , the corresponding initial value problem is   Before solving this equation, let us investigate the behavior of its solutions.  The equilibrium solution satisfies   Consequently,   When the outstanding balance is greater than , interest accrues more quickly than the borrower makes repayments. The balance therefore increases.  When the outstanding balance is less than , repayments exceed the rate at which interest accrues. The balance therefore decreases.  Thus, the equilibrium solution is a source.   The phase line for the continuous loan repayment model.        A    \\frac{p}{r}     Balance increases  Balance decreases  Source            Solving the differential equation gives   The relationship between the initial balance and the equilibrium amount determines the behavior of the solution.   Behavior of the Loan Repayment Model    Initial Condition  Behavior  Interpretation     Decreasing  Loan is eventually repaid.     Constant  Repayments cover only interest.     Increasing  Outstanding balance grows.     Equivalently, for a positive initial loan balance, the loan is eventually repaid precisely when    Determining a Repayment Time  Suppose a loan has an initial balance of 10000 dollars and accrues interest continuously at an annual rate of 6 percent.  Repayments are made continuously at a rate of 1200 dollars per year.  Determine when the loan will be repaid.  The corresponding initial value problem is   The equilibrium balance is   Since the initial balance is less than the equilibrium balance, the outstanding balance decreases.  The solution is   The loan is repaid when .  Solving gives   Under the assumptions of the model, the loan is repaid after approximately 11.55 years.    Investigating the effect of the repayment rate on the outstanding balance of a loan.    Use the interactive to investigate how changing the repayment rate influences the outstanding balance.  In particular, determine the repayment rate for which the outstanding balance remains constant.   The mathematical solution to the loan repayment equation may eventually become negative.  A negative value does not represent an outstanding loan balance in the model we constructed.  Once the balance reaches zero, the assumptions concerning interest and repayments must be reconsidered.       An account initially contains 5000 dollars and earns interest continuously at an annual rate of 3 percent.  Construct and solve an initial value problem describing the account balance. Determine when the balance reaches 8000 dollars.      An account initially contains 2000 dollars, earns interest continuously at an annual rate of 4 percent, and receives deposits at a continuous rate of 600 dollars per year.  Determine the account balance after five years.      A loan of 15000 dollars accrues interest continuously at an annual rate of 5 percent.     Determine the repayment rate for which the outstanding balance remains constant.    Describe the behavior of the balance when the repayment rate is 600 dollars per year.    Determine the repayment time when the repayment rate is 1500 dollars per year.          Physics\/Engineering Applications  In many physical situations, differential equations arise from laws describing relationships between measurable quantities.  Rather than constructing a balance equation solely by considering quantities entering and leaving a region, we may use an established physical law to describe how a quantity changes.   Falling Bodies with Resistance  Consider an object falling through a medium, such as air or water.  We wish to investigate the velocity of the object as a function of time.  Let denote the constant mass of the object, and let denote the magnitude of the acceleration due to gravity.  Choose the downward direction to be positive. Let denote the position of the object measured in this direction.  Its velocity and acceleration are given by   Newton's Second Law states that the net force acting on an object is the product of its mass and acceleration:   We will assume that the only forces acting on the object are gravity and a resistive force proportional to its velocity.  Since downward is positive, the gravitational force is .  The resistive force acts in the direction opposite the velocity. We model this force as where is a constant describing the resistance of the medium.   Forces acting on an object moving downward through a resistive medium.       m     mg     \\gamma v     v     +y              Applying Newton's Second Law gives   If the initial velocity is , then the initial value problem is   Notice that the equation is first-order, linear, separable, and autonomous.    Terminal Velocity  Before solving the differential equation, consider how the velocity of the object influences its acceleration.  When the velocity is small and positive, the gravitational force exceeds the resistive force, so the object accelerates downward.  As the downward velocity increases, the resistive force increases in magnitude.  There is a particular velocity at which the gravitational and resistive forces balance.  At this velocity, the net force is zero and the acceleration is zero.  Setting gives     The terminal velocity of a falling object is the limiting velocity approached as the gravitational and resistive forces balance.  In the linear resistance model, the terminal velocity is     The velocity equation can now be written as   This form makes the qualitative behavior of its solutions particularly apparent.     If , then .    If , then .    If , then .     Therefore, the terminal velocity is an equilibrium solution and is a sink.   The terminal velocity is an attracting equilibrium of the velocity equation.        v    v_T     Velocity decreases  Velocity increases  Sink            We can consequently predict that the velocity approaches the terminal velocity without explicitly determining the solution.  Notice that an equilibrium velocity does not mean that the object is stationary. Instead, it means that the velocity of the object is no longer changing.    Determining Velocity and Position  The differential equation can be solved using separation of variables or the Laplace transform.  Using separation of variables, we obtain   Applying the initial condition and including the equilibrium solution gives   Substituting the expression for the terminal velocity gives   Since , we have as predicted by the phase line.  To determine the position of the object, recall that   If , then the Fundamental Theorem of Calculus gives   We have thus recovered the position of the object by first determining its velocity and then integrating.   An Object Released from Rest  An object with a mass of 2 kilograms is released from rest.  Assume that meters per second squared and that the linear resistance coefficient is kilogram per second.  Determine the velocity of the object, its terminal velocity, and the distance it falls during the first five seconds.  The initial value problem is   The terminal velocity is meters per second.  The velocity is therefore   Taking the initial position to be zero, the downward displacement is   After five seconds,   Assuming the object has not encountered an obstruction, it falls approximately 62.02 meters during the first five seconds.    Investigating how mass, resistance, and initial velocity influence the velocity of a falling object.    Use the interactive to investigate the following questions.     How does increasing the mass influence the terminal velocity when the resistance coefficient remains fixed?    How does increasing the resistance coefficient influence the terminal velocity?    Does changing the initial velocity change the terminal velocity?    What happens when the initial velocity exceeds the terminal velocity?       Comparing Mathematical Models  Suppose we reconsider the assumption that the resistive force is proportional to velocity.  One possible alternative is to neglect resistance entirely.  In this case, Newton's Second Law gives   If the object is released from rest, then   Unlike the linear resistance model, this model predicts that the velocity increases without bound.  A second possible alternative is to assume that the magnitude of the resistive force is proportional to the square of the speed.  A signed expression for this resistive force is where .  When the object is moving downward, , so the velocity equation becomes   This equation is nonlinear but separable and autonomous.  For downward motion, its equilibrium velocity is   The linear and quadratic resistance models therefore both predict a terminal velocity, but they describe different relationships between velocity and acceleration.   Comparing falling-body models with no resistance, linear resistance, and quadratic resistance. The two resistance coefficients are chosen so that the models have the same terminal velocity.     f(t)=10*t  g(t)=20*(1-exp(-t\/2))  h(t)=20*(exp(t)-1)\/(exp(t)+1)         No resistance  Quadratic resistance  Linear resistance              The appropriateness of each model depends on the physical characteristics of the object and the medium through which it moves.  Mathematical analysis allows us to determine the consequences of each set of assumptions. Determining which model most appropriately describes an actual object requires additional physical information or experimental observations.      An object of mass 5 kilograms is released from rest. Assume that meters per second squared and that the linear resistance coefficient is kilograms per second.     Construct an initial value problem describing the velocity.    Determine the terminal velocity.    Solve the initial value problem.    Determine when the velocity reaches 90 percent of the terminal velocity.         An object satisfies the velocity equation   Without explicitly solving the differential equation, describe the behavior of the solutions satisfying each of the following initial conditions.                      Consider the quadratic resistance model   Determine the terminal velocity and use a phase line to describe the behavior of nonnegative solutions.       Recognizing Common Mathematical Structures  Although the applications considered throughout this module describe different situations, many of their differential equations share common mathematical structures.  For example, consider the following equations.   Common Structures in First-Order Models    Application  Differential Equation    Exponential population growth     Continuous compounding     Newton's Law of Cooling     Constant-volume mixing       Linear resistance       Loan repayment      In particular, the cooling, constant-volume mixing, and linear resistance models all have the form   The quantity represents an equilibrium value, and the rate of change of is proportional to the difference between its current value and its equilibrium value.  The solution satisfying is   Consequently, the difference between the quantity and its equilibrium value satisfies   Thus, the difference between the current value and the equilibrium value decays exponentially.   The common mathematical structure of models describing exponential approach toward an equilibrium value.    Recognizing this mathematical structure allows us to transfer conclusions from one application to another.  For example, the same mathematical reasoning explains why the temperature of an object approaches its surrounding temperature, why the concentration in a constant-volume mixing tank approaches the incoming concentration, and why the velocity of a falling object approaches its terminal velocity.  In each case, the quantity changes toward an attracting equilibrium, and the magnitude of its rate of change decreases as the quantity approaches that equilibrium.  The loan repayment model provides an instructive contrast.  Its differential equation has the form   The corresponding solution is   Rather than decaying, the difference between the current value and the equilibrium value grows exponentially.   Exponential approach toward an attracting equilibrium compared with exponential departure from a repelling equilibrium.     f(t,b)=5+(b-5)*exp(-0.5*t)  g(t,b)=5+(b-5)*exp(0.5*t)  f1(t)=f(t,1)  f2(t)=f(t,3)  f3(t)=f(t,4)  f4(t)=f(t,6)  f5(t)=f(t,7)  f6(t)=f(t,9)  g1(t)=g(t,1)  g2(t)=g(t,3)  g3(t)=g(t,4)  g4(t)=g(t,6)  g5(t)=g(t,7)  g6(t)=g(t,9)                Q'=0.5(5-Q)   Attracting equilibrium                Q'=0.5(Q-5)   Repelling equilibrium            A relatively small change in the mathematical relationship between a quantity and its rate of change produces a substantial change in the behavior of its solutions.  This observation illustrates why the qualitative analysis of differential equations is valuable in mathematical modeling.  We are interested not only in determining formulas for solutions, but also in understanding how the structure of a differential equation influences the behavior of the quantities represented by those solutions.    Looking Back and Looking Forward  Throughout this module, we have investigated mathematical relationships involving quantities and their rates of change.  We began by considering what it means for a function to satisfy a differential equation. We then developed techniques for recovering functions from information about their rates of change.  We investigated how changing the representation of a differential equation can make it easier to solve, and how graphical and algebraic information can allow us to understand solutions without explicitly determining them.  Finally, we have used these ideas to construct and investigate mathematical models.  In the falling-body model, we considered the relationship   Because velocity is the derivative of position, we could equivalently express this relationship as   The resulting equation is a second-order differential equation describing the position of the object.  In this particular situation, we were able to investigate velocity independently of position. Consequently, we could solve a first-order equation for velocity and then integrate to recover position.  However, suppose that an additional force depends on the position of the object.  For example, an object attached to a spring may satisfy an equation of the form   Here, the acceleration depends on both the velocity and the position of the object.  We can no longer investigate the velocity independently of the position using the same approach.  In the next module, we will develop techniques for investigating second-order differential equations and examine how relationships involving higher-order derivatives influence the structure and behavior of their solutions.   "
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
  "id": "def-mathematical-model",
  "level": "2",
  "url": "fo6.html#def-mathematical-model",
  "type": "Definition",
  "number": "1.6.1",
  "title": "",
  "body": "  A mathematical model is a mathematical representation of a situation constructed using assumptions about the quantities and relationships involved in that situation.   "
},
{
  "id": "fig-fo6-modeling-process",
  "level": "2",
  "url": "fo6.html#fig-fo6-modeling-process",
  "type": "Figure",
  "number": "1.6.2",
  "title": "",
  "body": " The mathematical modeling process.          Physical Situation  Identify relevant quantities  Mathematical Assumptions  Describe relationships  Differential Equation  Express relationships between rates  Mathematical Analysis  Solve or investigate qualitatively  Interpretation  Evaluate conclusions in context                      "
},
{
  "id": "def-balance-principle",
  "level": "2",
  "url": "fo6.html#def-balance-principle",
  "type": "Definition",
  "number": "1.6.3",
  "title": "",
  "body": "  The balance principle expresses the rate of change of a quantity as the difference between the total rate at which the quantity is added and the total rate at which the quantity is removed:    "
},
{
  "id": "sec-first-order-balance-principle-9",
  "level": "2",
  "url": "fo6.html#sec-first-order-balance-principle-9",
  "type": "Example",
  "number": "1.6.4",
  "title": "Identifying Rates of Change.",
  "body": " Identifying Rates of Change  Water enters a reservoir at a rate of 12 liters per minute and leaves at a rate of 8 liters per minute.  Let represent the volume of water in the reservoir, measured in liters.  Applying the balance principle gives   If the reservoir initially contains 100 liters, then the corresponding initial value problem is   Integrating and applying the initial condition gives   If the reservoir has a capacity of 200 liters, the model predicts that the reservoir becomes full when   Although the function is defined for every real number, the model constructed here is only appropriate for , assuming that no additional process has been introduced to account for overflowing water.  "
},
{
  "id": "sec-first-order-balance-principle-10",
  "level": "2",
  "url": "fo6.html#sec-first-order-balance-principle-10",
  "type": "Remark",
  "number": "1.6.5",
  "title": "",
  "body": " The units of the quantities appearing in a differential equation provide an important means of checking the consistency of a model.  If is measured in kilograms and is measured in minutes, then every term in an equation describing must have units of kilograms per minute.  Consistent units do not guarantee that a model is correct, but inconsistent units indicate that something in the construction of the model needs to be reconsidered.  "
},
{
  "id": "fig-fo6-mixing-tank",
  "level": "2",
  "url": "fo6.html#fig-fo6-mixing-tank",
  "type": "Figure",
  "number": "1.6.6",
  "title": "",
  "body": " A mixing tank with an inflow and an outflow.               Inflow   r_{in},C_{in}      Outflow   r_{out}          V(t)    x(t)    C_{out}=\\frac{x(t)}{V(t)}             "
},
{
  "id": "sec-first-order-applications-mixing-first-order-9",
  "level": "2",
  "url": "fo6.html#sec-first-order-applications-mixing-first-order-9",
  "type": "Table",
  "number": "1.6.7",
  "title": "Quantities in a Mixing Model",
  "body": " Quantities in a Mixing Model    Symbol  Meaning  Example Units     Amount of dissolved substance  kg     Volume of solution  L     Volumetric inflow rate  L\/min     Volumetric outflow rate  L\/min     Inflow concentration  kg\/L     Outflow concentration  kg\/L    "
},
{
  "id": "thm-first-order-mixing-model",
  "level": "2",
  "url": "fo6.html#thm-first-order-mixing-model",
  "type": "Theorem",
  "number": "1.6.8",
  "title": "",
  "body": "  Under the assumptions described above, the amount of dissolved substance in a mixing tank satisfies   The model applies while the volume of solution is positive and does not exceed the capacity of the tank.   "
},
{
  "id": "ex-fo6-constant-volume-mixing",
  "level": "2",
  "url": "fo6.html#ex-fo6-constant-volume-mixing",
  "type": "Example",
  "number": "1.6.9",
  "title": "A Constant-Volume Mixing Tank.",
  "body": " A Constant-Volume Mixing Tank  A tank contains 100 liters of solution in which 5 kilograms of salt are dissolved. Brine containing 0.2 kilograms of salt per liter enters the tank at a rate of 4 liters per minute.  The well-stirred solution leaves the tank at the same rate.  Determine the amount of salt in the tank at time .  Let denote the amount of salt in kilograms after minutes.  Salt enters the tank at a rate of kilograms per minute.  Salt leaves the tank at a rate of kilograms per minute.  Consequently, the initial value problem is   Notice that the equilibrium amount of salt is 20 kilograms.  Because the initial amount is less than 20 kilograms, we expect the amount of salt to increase toward 20 kilograms.  To determine the solution, we can use separation of variables.  Rewrite the equation as   For nonconstant solutions, separating variables and integrating gives   Allowing also recovers the equilibrium solution.  Applying the initial condition gives   Therefore,   As expected,   The concentration of salt in the tank consequently approaches kilograms per liter, the concentration of the incoming brine.  "
},
{
  "id": "fig-fo6-constant-volume",
  "level": "2",
  "url": "fo6.html#fig-fo6-constant-volume",
  "type": "Figure",
  "number": "1.6.10",
  "title": "",
  "body": " Investigating how the initial amount of salt influences a constant-volume mixing model.   "
},
{
  "id": "sec-mixing-constant-volume-14",
  "level": "2",
  "url": "fo6.html#sec-mixing-constant-volume-14",
  "type": "Remark",
  "number": "1.6.11",
  "title": "",
  "body": " We could also solve the preceding initial value problem using the Laplace transform.  Applying the transform gives   Applying the inverse Laplace transform recovers   The two techniques provide different mathematical routes to the same solution.  "
},
{
  "id": "thm-mixing-concentration-model",
  "level": "2",
  "url": "fo6.html#thm-mixing-concentration-model",
  "type": "Theorem",
  "number": "1.6.12",
  "title": "",
  "body": "  Under the assumptions of the mixing model, the concentration satisfies   This differential equation is separable wherever the volume is positive.   "
},
{
  "id": "ex-fo6-variable-volume-mixing",
  "level": "2",
  "url": "fo6.html#ex-fo6-variable-volume-mixing",
  "type": "Example",
  "number": "1.6.13",
  "title": "A Tank with Increasing Volume.",
  "body": " A Tank with Increasing Volume  A 100-liter tank contains 10 kilograms of salt dissolved in 60 liters of solution. Brine containing 0.1 kilograms of salt per liter enters at a rate of 5 liters per minute.  The well-stirred solution leaves at a rate of 3 liters per minute.  How much salt is in the tank when the tank becomes full?  The volume of solution satisfies   Thus, the tank becomes full when   Applying the mixing model directly to the amount of salt gives   Instead of solving this equation directly, consider the concentration   By , the concentration satisfies   The initial concentration is   Separating variables and integrating gives   Applying the initial condition gives   Therefore, the concentration is   Recovering the amount of salt gives   Evaluating at gives   There are approximately 11.86 kilograms of salt in the tank when the tank becomes full.  "
},
{
  "id": "fig-fo6-variable-volume",
  "level": "2",
  "url": "fo6.html#fig-fo6-variable-volume",
  "type": "Figure",
  "number": "1.6.14",
  "title": "",
  "body": " The volume, amount of salt, and concentration in the variable-volume mixing example.     V(t)=60+2*t  S(t)=(60+2*t)\/10+240*sqrt(60)\/(60+2*t)^(3\/2)  C(t)=0.1+240*sqrt(60)\/(60+2*t)^(5\/2)         Volume (L)         Salt (kg)         Concentration (kg\/L)          "
},
{
  "id": "sec-mixing-variable-volume-20",
  "level": "2",
  "url": "fo6.html#sec-mixing-variable-volume-20",
  "type": "Remark",
  "number": "1.6.15",
  "title": "",
  "body": " Although the concentration function is mathematically defined for all , the tank becomes full after 20 minutes.  Predicting the behavior of the system after that time would require us to reconsider the assumptions of the model.  "
},
{
  "id": "sec-first-order-applications-mixing-first-order-20-1",
  "level": "2",
  "url": "fo6.html#sec-first-order-applications-mixing-first-order-20-1",
  "type": "Exercise",
  "number": "1",
  "title": "",
  "body": "  A tank contains 200 liters of solution in which 8 kilograms of salt are dissolved. Brine containing 0.1 kilograms of salt per liter enters at a rate of 5 liters per minute. The well-stirred solution leaves at the same rate.     Construct an initial value problem describing the amount of salt in the tank.    Determine and classify the equilibrium solution.    Solve the initial value problem.    Determine the amount of salt after 30 minutes.    Interpret the limiting concentration.      "
},
{
  "id": "sec-first-order-applications-mixing-first-order-20-2",
  "level": "2",
  "url": "fo6.html#sec-first-order-applications-mixing-first-order-20-2",
  "type": "Exercise",
  "number": "2",
  "title": "",
  "body": "  A tank with a capacity of 150 liters initially contains 100 liters of solution and 20 kilograms of salt. Pure water enters at a rate of 6 liters per minute, and the well-stirred solution leaves at a rate of 4 liters per minute.     Determine the volume of solution at time .    Construct a differential equation describing the concentration of salt.    Determine the concentration as a function of time.    Determine the amount of salt when the tank becomes full.      "
},
{
  "id": "sec-first-order-applications-mixing-first-order-20-3",
  "level": "2",
  "url": "fo6.html#sec-first-order-applications-mixing-first-order-20-3",
  "type": "Exercise",
  "number": "3",
  "title": "",
  "body": "  Explain why the assumption that the solution is well stirred is necessary in constructing our mixing model.  Which expression in the model would need to be reconsidered if this assumption were not appropriate?   "
},
{
  "id": "sec-continuous-compounding-9",
  "level": "2",
  "url": "fo6.html#sec-continuous-compounding-9",
  "type": "Example",
  "number": "1.6.16",
  "title": "Continuous Compounding.",
  "body": " Continuous Compounding  Suppose 2000 dollars is deposited into an account earning interest continuously at an annual rate of 4 percent.  Determine the account balance after 10 years and determine how long it takes for the balance to double.  The corresponding initial value problem is   Its solution is   After 10 years,   To determine the doubling time, solve   Under the assumptions of the model, the account balance doubles after approximately 17.33 years.  "
},
{
  "id": "sec-continuous-deposits-9",
  "level": "2",
  "url": "fo6.html#sec-continuous-deposits-9",
  "type": "Example",
  "number": "1.6.17",
  "title": "Accumulating Savings.",
  "body": " Accumulating Savings  Suppose an account initially contains 1000 dollars, earns interest continuously at an annual rate of 5 percent, and receives additional deposits at a continuous rate of 1200 dollars per year.  The corresponding initial value problem is   Using the preceding solution formula,   After 10 years, the balance is   "
},
{
  "id": "sec-continuous-deposits-10",
  "level": "2",
  "url": "fo6.html#sec-continuous-deposits-10",
  "type": "Remark",
  "number": "1.6.18",
  "title": "",
  "body": " Continuous deposits provide an idealized model of regularly depositing money into an account.  Actual deposits generally occur at discrete times. The appropriateness of a continuous model depends on the purpose of the investigation.  "
},
{
  "id": "fig-fo6-loan-phaseline",
  "level": "2",
  "url": "fo6.html#fig-fo6-loan-phaseline",
  "type": "Figure",
  "number": "1.6.19",
  "title": "",
  "body": " The phase line for the continuous loan repayment model.        A    \\frac{p}{r}     Balance increases  Balance decreases  Source           "
},
{
  "id": "sec-continuous-loan-repayment-16",
  "level": "2",
  "url": "fo6.html#sec-continuous-loan-repayment-16",
  "type": "Table",
  "number": "1.6.20",
  "title": "Behavior of the Loan Repayment Model",
  "body": " Behavior of the Loan Repayment Model    Initial Condition  Behavior  Interpretation     Decreasing  Loan is eventually repaid.     Constant  Repayments cover only interest.     Increasing  Outstanding balance grows.    "
},
{
  "id": "ex-fo6-loan-repayment",
  "level": "2",
  "url": "fo6.html#ex-fo6-loan-repayment",
  "type": "Example",
  "number": "1.6.21",
  "title": "Determining a Repayment Time.",
  "body": " Determining a Repayment Time  Suppose a loan has an initial balance of 10000 dollars and accrues interest continuously at an annual rate of 6 percent.  Repayments are made continuously at a rate of 1200 dollars per year.  Determine when the loan will be repaid.  The corresponding initial value problem is   The equilibrium balance is   Since the initial balance is less than the equilibrium balance, the outstanding balance decreases.  The solution is   The loan is repaid when .  Solving gives   Under the assumptions of the model, the loan is repaid after approximately 11.55 years.  "
},
{
  "id": "fig-fo6-loan-repayment",
  "level": "2",
  "url": "fo6.html#fig-fo6-loan-repayment",
  "type": "Figure",
  "number": "1.6.22",
  "title": "",
  "body": " Investigating the effect of the repayment rate on the outstanding balance of a loan.   "
},
{
  "id": "sec-continuous-loan-repayment-22",
  "level": "2",
  "url": "fo6.html#sec-continuous-loan-repayment-22",
  "type": "Remark",
  "number": "1.6.23",
  "title": "",
  "body": " The mathematical solution to the loan repayment equation may eventually become negative.  A negative value does not represent an outstanding loan balance in the model we constructed.  Once the balance reaches zero, the assumptions concerning interest and repayments must be reconsidered.  "
},
{
  "id": "sec-first-order-applications-finance-7-1",
  "level": "2",
  "url": "fo6.html#sec-first-order-applications-finance-7-1",
  "type": "Exercise",
  "number": "1",
  "title": "",
  "body": "  An account initially contains 5000 dollars and earns interest continuously at an annual rate of 3 percent.  Construct and solve an initial value problem describing the account balance. Determine when the balance reaches 8000 dollars.   "
},
{
  "id": "sec-first-order-applications-finance-7-2",
  "level": "2",
  "url": "fo6.html#sec-first-order-applications-finance-7-2",
  "type": "Exercise",
  "number": "2",
  "title": "",
  "body": "  An account initially contains 2000 dollars, earns interest continuously at an annual rate of 4 percent, and receives deposits at a continuous rate of 600 dollars per year.  Determine the account balance after five years.   "
},
{
  "id": "sec-first-order-applications-finance-7-3",
  "level": "2",
  "url": "fo6.html#sec-first-order-applications-finance-7-3",
  "type": "Exercise",
  "number": "3",
  "title": "",
  "body": "  A loan of 15000 dollars accrues interest continuously at an annual rate of 5 percent.     Determine the repayment rate for which the outstanding balance remains constant.    Describe the behavior of the balance when the repayment rate is 600 dollars per year.    Determine the repayment time when the repayment rate is 1500 dollars per year.      "
},
{
  "id": "fig-fo6-falling-body",
  "level": "2",
  "url": "fo6.html#fig-fo6-falling-body",
  "type": "Figure",
  "number": "1.6.24",
  "title": "",
  "body": " Forces acting on an object moving downward through a resistive medium.       m     mg     \\gamma v     v     +y             "
},
{
  "id": "def-terminal-velocity",
  "level": "2",
  "url": "fo6.html#def-terminal-velocity",
  "type": "Definition",
  "number": "1.6.25",
  "title": "",
  "body": "  The terminal velocity of a falling object is the limiting velocity approached as the gravitational and resistive forces balance.  In the linear resistance model, the terminal velocity is    "
},
{
  "id": "fig-fo6-terminal-velocity-phaseline",
  "level": "2",
  "url": "fo6.html#fig-fo6-terminal-velocity-phaseline",
  "type": "Figure",
  "number": "1.6.26",
  "title": "",
  "body": " The terminal velocity is an attracting equilibrium of the velocity equation.        v    v_T     Velocity decreases  Velocity increases  Sink           "
},
{
  "id": "ex-fo6-falling-body",
  "level": "2",
  "url": "fo6.html#ex-fo6-falling-body",
  "type": "Example",
  "number": "1.6.27",
  "title": "An Object Released from Rest.",
  "body": " An Object Released from Rest  An object with a mass of 2 kilograms is released from rest.  Assume that meters per second squared and that the linear resistance coefficient is kilogram per second.  Determine the velocity of the object, its terminal velocity, and the distance it falls during the first five seconds.  The initial value problem is   The terminal velocity is meters per second.  The velocity is therefore   Taking the initial position to be zero, the downward displacement is   After five seconds,   Assuming the object has not encountered an obstruction, it falls approximately 62.02 meters during the first five seconds.  "
},
{
  "id": "fig-fo6-terminal-velocity",
  "level": "2",
  "url": "fo6.html#fig-fo6-terminal-velocity",
  "type": "Figure",
  "number": "1.6.28",
  "title": "",
  "body": " Investigating how mass, resistance, and initial velocity influence the velocity of a falling object.   "
},
{
  "id": "fig-fo6-resistance-comparison",
  "level": "2",
  "url": "fo6.html#fig-fo6-resistance-comparison",
  "type": "Figure",
  "number": "1.6.29",
  "title": "",
  "body": " Comparing falling-body models with no resistance, linear resistance, and quadratic resistance. The two resistance coefficients are chosen so that the models have the same terminal velocity.     f(t)=10*t  g(t)=20*(1-exp(-t\/2))  h(t)=20*(exp(t)-1)\/(exp(t)+1)         No resistance  Quadratic resistance  Linear resistance             "
},
{
  "id": "sec-first-order-applications-physics-engineering-8-1",
  "level": "2",
  "url": "fo6.html#sec-first-order-applications-physics-engineering-8-1",
  "type": "Exercise",
  "number": "1",
  "title": "",
  "body": "  An object of mass 5 kilograms is released from rest. Assume that meters per second squared and that the linear resistance coefficient is kilograms per second.     Construct an initial value problem describing the velocity.    Determine the terminal velocity.    Solve the initial value problem.    Determine when the velocity reaches 90 percent of the terminal velocity.      "
},
{
  "id": "sec-first-order-applications-physics-engineering-8-2",
  "level": "2",
  "url": "fo6.html#sec-first-order-applications-physics-engineering-8-2",
  "type": "Exercise",
  "number": "2",
  "title": "",
  "body": "  An object satisfies the velocity equation   Without explicitly solving the differential equation, describe the behavior of the solutions satisfying each of the following initial conditions.                   "
},
{
  "id": "sec-first-order-applications-physics-engineering-8-3",
  "level": "2",
  "url": "fo6.html#sec-first-order-applications-physics-engineering-8-3",
  "type": "Exercise",
  "number": "3",
  "title": "",
  "body": "  Consider the quadratic resistance model   Determine the terminal velocity and use a phase line to describe the behavior of nonnegative solutions.   "
},
{
  "id": "sec-first-order-applications-synthesis-4",
  "level": "2",
  "url": "fo6.html#sec-first-order-applications-synthesis-4",
  "type": "Table",
  "number": "1.6.30",
  "title": "Common Structures in First-Order Models",
  "body": " Common Structures in First-Order Models    Application  Differential Equation    Exponential population growth     Continuous compounding     Newton's Law of Cooling     Constant-volume mixing       Linear resistance       Loan repayment     "
},
{
  "id": "fig-fo6-equilibrium-structure",
  "level": "2",
  "url": "fo6.html#fig-fo6-equilibrium-structure",
  "type": "Figure",
  "number": "1.6.31",
  "title": "",
  "body": " The common mathematical structure of models describing exponential approach toward an equilibrium value.   "
},
{
  "id": "fig-fo6-equilibrium-comparison",
  "level": "2",
  "url": "fo6.html#fig-fo6-equilibrium-comparison",
  "type": "Figure",
  "number": "1.6.32",
  "title": "",
  "body": " Exponential approach toward an attracting equilibrium compared with exponential departure from a repelling equilibrium.     f(t,b)=5+(b-5)*exp(-0.5*t)  g(t,b)=5+(b-5)*exp(0.5*t)  f1(t)=f(t,1)  f2(t)=f(t,3)  f3(t)=f(t,4)  f4(t)=f(t,6)  f5(t)=f(t,7)  f6(t)=f(t,9)  g1(t)=g(t,1)  g2(t)=g(t,3)  g3(t)=g(t,4)  g4(t)=g(t,6)  g5(t)=g(t,7)  g6(t)=g(t,9)                Q'=0.5(5-Q)   Attracting equilibrium                Q'=0.5(Q-5)   Repelling equilibrium           "
},
{
  "id": "worksheet-FO1",
  "level": "1",
  "url": "worksheet-FO1.html",
  "type": "Worksheet",
  "number": "2.1",
  "title": "FO1: Solutions to Differential Equations",
  "body": " FO1: Solutions to Differential Equations      I can determine if a function or family of functions is a solution to a given differential equation, classify a differential equation as linear or nonlinear, and identify its order.     Throughout these investigations, your group will examine what it means for a function to satisfy a differential equation and how the mathematical structure of a differential equation can be described.  Although some computations may be distributed among group members, everyone should contribute to the discussion and be prepared to explain the reasoning behind the group's conclusions.  You do not need to agree initially, but you should work toward a shared mathematical understanding.      What Makes a Function a Solution?   Consider the differential equation Your group will investigate the following six functions on .    Function  Formula  Function  Formula    A   D     B   E     C   F       Predict   Before performing any computations, discuss which functions you suspect are solutions. What features of the functions inform your predictions?     Investigate   Distribute the six functions among your group members. Determine whether each function satisfies the differential equation and explain your reasoning to one another.    Function    Solution?    A       B       C       D       E       F          Conjecture   What relationships do you observe among the functions that are solutions? Use your observations to propose a family of solutions containing all of the functions you identified.     Justify   Develop a mathematical argument demonstrating that every member of your proposed family satisfies the differential equation.     Evaluate   Another group claims that your argument establishes that every possible solution belongs to your proposed family.  Does your argument establish this claim? Explain the difference between verifying a family of solutions and establishing that the family contains every solution.         Where Is a Function a Solution?   Consider the differential equation and the proposed solution       f(x)=-1\/x        y=-\\frac{1}{x}              Verify   Differentiate the proposed function and substitute it into the differential equation. For which values of does the resulting equality hold?     Investigate   Determine whether the proposed function is a solution on each of the following intervals. Provide mathematical evidence for your conclusions.    Interval  Solution?  Justification                                     Connect   Consider the following two initial conditions.            For each initial condition, identify the largest interval containing the initial input on which the proposed function satisfies the differential equation.     Generalize   A student argues that a function is a solution whenever substitution produces a true algebraic equality.  What additional information must be considered? Revise the student's claim to account for your observations.         When Does a Proposed Function Become a Solution?   Each of the following proposed functions involves a real parameter . Determine all values of for which the function satisfies the corresponding differential equation on the indicated interval.     Differential Equation  Proposed Function  Interval    A       B       C       D         Predict   Must each investigation produce exactly one permissible value of ? Discuss the possible outcomes before beginning your computations.     Investigate   Distribute the four investigations among your group members.  For each investigation, determine the permissible values of and establish why no other values work. Share your arguments with one another.     Compare   Compare your results. How many permissible parameter values arise in each investigation? How many distinct functions arise from those parameter values?    Investigation  Permissible Values  Number of Distinct Functions    A      B      C      D         Interpret   Compare the role of in Investigations A and D.  What is the difference between a parameter whose value is restricted by the differential equation and an arbitrary constant that selects a member of a family of solutions?     Construct   Construct an example for which no real value of a parameter makes a proposed function a solution to a differential equation. Justify your construction.         Are These the Same Family?   Three students propose families of solutions to the differential equation In each family, is an arbitrary real constant.    Family A  Family B  Family C           Predict and Verify   Do you believe the three students have proposed the same family of functions?  Distribute the families among your group members and verify that every member of each family satisfies the differential equation.     Represent   Sketch several members of each family on the coordinate systems below. Choose parameter values that help illustrate similarities and differences among the families.          Family A      Family B      Family C          Investigate Initial Conditions   For each initial condition, determine all real values of in each family that produce a function satisfying that initial condition.  If no such value exists, indicate that in the table.    Initial Condition  Family A  Family B  Family C                               Compare   Family B can have two different parameter values satisfying the same initial condition.  Do these parameter values produce two distinct solutions to the initial value problem? Explain your reasoning.     Defend   A student argues that the three families must be equivalent because each contains an arbitrary constant.  Develop a mathematical response using your sketches and initial condition investigations. Describe how the three collections of functions are related.         What Does the Structure of an Equation Tell Us?   The following differential equations describe relationships between an unknown function and its derivatives with respect to .    Label  Differential Equation  Label  Differential Equation    A   F     B   G     C   H     D   I     E   J       Sort by Order   Organize the equations into collections according to their order.    First Order  Second Order  Third Order         What mathematical feature determines the order of a differential equation?     Sort by Linearity   Reorganize the same equations according to whether they are linear or nonlinear.    Linear  Nonlinear        Identify any equations for which your group initially disagreed. Resolve those disagreements by referring to the mathematical structure of the equations.     Evaluate Competing Claims   Consider the following claims.     Student A: Any differential equation containing a squared quantity is nonlinear.    Student B: Any differential equation containing a trigonometric function is nonlinear.    Student C: A differential equation is linear whenever the dependent variable and its derivatives appear only to the first power.     Use specific equations from the table to evaluate each claim. Revise the claims as necessary.     Construct and Exchange   Construct one example of each of the following types of differential equations.    Type  Your Example    First-order linear     First-order nonlinear     Second-order linear     Second-order nonlinear     Exchange your equations with another group without identifying their classifications. Classify the other group's equations and discuss any disagreements.     Generalize   Develop a concise description of how to determine whether a differential equation is linear.  Your description should distinguish between the roles of the independent variable, the dependent variable, and the derivatives of the dependent variable.         Collective Synthesis   Throughout these investigations, your group has examined relationships between differential equations, individual solutions, families of solutions, initial conditions, and the structure of differential equations.    Connect the Ideas   Consider the following diagram.       Differential Equation   Order and Linearity   Family of Solutions   Initial Condition   Particular Solution   Interval of Validity                        Describe the mathematical relationship represented by each arrow in the diagram.     Develop a Shared Understanding   Develop a collective response to the following question.   What does it mean for a function or family of functions to be a solution to a differential equation?   Your response should account for the role of derivatives, intervals, arbitrary constants, and initial conditions.     Looking Forward   Suppose you are given a differential equation but are not given a proposed solution.  How is the task of determining a solution different from the task of verifying a proposed solution?  What mathematical questions would you need to investigate in order to determine a solution?         Extension: What Can We Know About an Unknown Solution?   Suppose that is a solution to the differential equation Four students make claims about the behavior of .   Student A: Every solution must be increasing because its derivative is always nonnegative.   Student B: A solution could be constant because its derivative can equal zero.   Student C: A solution could have a horizontal tangent line without having a local extremum.   Student D: We cannot determine whether a solution is increasing until we know its formula.    Discuss   Individually consider each student's claim before discussing it with your group.  Which claims generate agreement? Which generate disagreement?     Investigate   Without determining a formula for , investigate the following questions.     Can be negative?    Under what conditions can ?    Can those conditions hold throughout an open interval?    Can a strictly increasing function have a horizontal tangent line?        Reach a Consensus   Develop a collective mathematical response to each student's claim.  If a claim is incorrect or imprecise, revise it to make it mathematically accurate.  Distinguish between a derivative being zero at an individual point and a derivative being zero throughout an interval.     Generalize   What information can a differential equation provide about a solution even when the formula for that solution is unknown?         Extension: Have We Changed the Solutions?   Consider the following three differential equations.    Equation A  Equation B  Equation C         Three students disagree about the relationships among the equations.   Student A: All three equations have exactly the same solutions because they are algebraically equivalent.   Student B: Dividing by the dependent variable may eliminate solutions.   Student C: Multiplying by the dependent variable must introduce additional solutions.    Discuss   Which arguments initially appear convincing? Identify any disagreements within your group.     Test   Determine whether each function below is a solution to each differential equation on .    Function  Equation A  Equation B  Equation C                               Resolve   Reconsider the three students' claims using your mathematical evidence.  Which claims have you established? Which claims have you disproved? Which claims remain unresolved?     Extend   Determine whether every solution to Equation A must also be a solution to Equation C.  Now consider the reverse relationship. Suppose that a differentiable function satisfies Equation C on an open interval.  Investigate the following two cases.     At a point where , what must be true about ?    At a point where , what can you establish about using differentiability and the behavior of the function near that point?     Use your reasoning to investigate whether Equation C actually has any solutions that are not solutions to Equation A.     Generalize   What precautions should we take when multiplying or dividing a differential equation by an expression involving its dependent variable?         Extension: Reverse-Engineering Differential Equations   Until now, we have generally been given a differential equation and asked to investigate whether a function satisfies it.  We will now reverse this process. Given a function or family of functions, we will construct differential equations that the function or family satisfies.    Construct   Consider the family of functions where is an arbitrary real constant.  Construct a first-order linear differential equation that every member of this family satisfies. Verify your construction.     Change the Structure   Construct two additional differential equations that every member of the same family satisfies.     A second-order linear differential equation.    A first-order nonlinear differential equation.     Verify both constructions.     Compare   Must the three differential equations you constructed have exactly the same collection of solutions?  Investigate the function . Determine whether it satisfies each of your three differential equations.  If your equations do not distinguish between and , modify one of your equations so that it does.     Challenge Another Group   Construct a new family of functions involving an arbitrary constant. Exchange your family with another group.  For the family you receive, construct a differential equation that every member satisfies.  Return your equation to the original group so that they can verify your construction and classify your differential equation.     Generalize   Can the same function satisfy differential equations of different orders?  Can the same function satisfy both linear and nonlinear differential equations?  What do your constructions suggest about the relationship between a differential equation and its collection of solutions?      "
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
  "body": " What Makes a Function a Solution?   Consider the differential equation Your group will investigate the following six functions on .    Function  Formula  Function  Formula    A   D     B   E     C   F       Predict   Before performing any computations, discuss which functions you suspect are solutions. What features of the functions inform your predictions?     Investigate   Distribute the six functions among your group members. Determine whether each function satisfies the differential equation and explain your reasoning to one another.    Function    Solution?    A       B       C       D       E       F          Conjecture   What relationships do you observe among the functions that are solutions? Use your observations to propose a family of solutions containing all of the functions you identified.     Justify   Develop a mathematical argument demonstrating that every member of your proposed family satisfies the differential equation.     Evaluate   Another group claims that your argument establishes that every possible solution belongs to your proposed family.  Does your argument establish this claim? Explain the difference between verifying a family of solutions and establishing that the family contains every solution.    "
},
{
  "id": "FO1-investigation-intervals",
  "level": "2",
  "url": "worksheet-FO1.html#FO1-investigation-intervals",
  "type": "Worksheet Exercise",
  "number": "2.1.2",
  "title": "Where Is a Function a Solution?",
  "body": " Where Is a Function a Solution?   Consider the differential equation and the proposed solution       f(x)=-1\/x        y=-\\frac{1}{x}              Verify   Differentiate the proposed function and substitute it into the differential equation. For which values of does the resulting equality hold?     Investigate   Determine whether the proposed function is a solution on each of the following intervals. Provide mathematical evidence for your conclusions.    Interval  Solution?  Justification                                     Connect   Consider the following two initial conditions.            For each initial condition, identify the largest interval containing the initial input on which the proposed function satisfies the differential equation.     Generalize   A student argues that a function is a solution whenever substitution produces a true algebraic equality.  What additional information must be considered? Revise the student's claim to account for your observations.    "
},
{
  "id": "FO1-investigation-3",
  "level": "2",
  "url": "worksheet-FO1.html#FO1-investigation-3",
  "type": "Worksheet Exercise",
  "number": "2.1.3",
  "title": "When Does a Proposed Function Become a Solution?",
  "body": " When Does a Proposed Function Become a Solution?   Each of the following proposed functions involves a real parameter . Determine all values of for which the function satisfies the corresponding differential equation on the indicated interval.     Differential Equation  Proposed Function  Interval    A       B       C       D         Predict   Must each investigation produce exactly one permissible value of ? Discuss the possible outcomes before beginning your computations.     Investigate   Distribute the four investigations among your group members.  For each investigation, determine the permissible values of and establish why no other values work. Share your arguments with one another.     Compare   Compare your results. How many permissible parameter values arise in each investigation? How many distinct functions arise from those parameter values?    Investigation  Permissible Values  Number of Distinct Functions    A      B      C      D         Interpret   Compare the role of in Investigations A and D.  What is the difference between a parameter whose value is restricted by the differential equation and an arbitrary constant that selects a member of a family of solutions?     Construct   Construct an example for which no real value of a parameter makes a proposed function a solution to a differential equation. Justify your construction.    "
},
{
  "id": "FO1-investigation-4",
  "level": "2",
  "url": "worksheet-FO1.html#FO1-investigation-4",
  "type": "Worksheet Exercise",
  "number": "2.1.4",
  "title": "Are These the Same Family?",
  "body": " Are These the Same Family?   Three students propose families of solutions to the differential equation In each family, is an arbitrary real constant.    Family A  Family B  Family C           Predict and Verify   Do you believe the three students have proposed the same family of functions?  Distribute the families among your group members and verify that every member of each family satisfies the differential equation.     Represent   Sketch several members of each family on the coordinate systems below. Choose parameter values that help illustrate similarities and differences among the families.          Family A      Family B      Family C          Investigate Initial Conditions   For each initial condition, determine all real values of in each family that produce a function satisfying that initial condition.  If no such value exists, indicate that in the table.    Initial Condition  Family A  Family B  Family C                               Compare   Family B can have two different parameter values satisfying the same initial condition.  Do these parameter values produce two distinct solutions to the initial value problem? Explain your reasoning.     Defend   A student argues that the three families must be equivalent because each contains an arbitrary constant.  Develop a mathematical response using your sketches and initial condition investigations. Describe how the three collections of functions are related.    "
},
{
  "id": "FO1-investigation-classification",
  "level": "2",
  "url": "worksheet-FO1.html#FO1-investigation-classification",
  "type": "Worksheet Exercise",
  "number": "2.1.5",
  "title": "What Does the Structure of an Equation Tell Us?",
  "body": " What Does the Structure of an Equation Tell Us?   The following differential equations describe relationships between an unknown function and its derivatives with respect to .    Label  Differential Equation  Label  Differential Equation    A   F     B   G     C   H     D   I     E   J       Sort by Order   Organize the equations into collections according to their order.    First Order  Second Order  Third Order         What mathematical feature determines the order of a differential equation?     Sort by Linearity   Reorganize the same equations according to whether they are linear or nonlinear.    Linear  Nonlinear        Identify any equations for which your group initially disagreed. Resolve those disagreements by referring to the mathematical structure of the equations.     Evaluate Competing Claims   Consider the following claims.     Student A: Any differential equation containing a squared quantity is nonlinear.    Student B: Any differential equation containing a trigonometric function is nonlinear.    Student C: A differential equation is linear whenever the dependent variable and its derivatives appear only to the first power.     Use specific equations from the table to evaluate each claim. Revise the claims as necessary.     Construct and Exchange   Construct one example of each of the following types of differential equations.    Type  Your Example    First-order linear     First-order nonlinear     Second-order linear     Second-order nonlinear     Exchange your equations with another group without identifying their classifications. Classify the other group's equations and discuss any disagreements.     Generalize   Develop a concise description of how to determine whether a differential equation is linear.  Your description should distinguish between the roles of the independent variable, the dependent variable, and the derivatives of the dependent variable.    "
},
{
  "id": "FO1-collective-synthesis",
  "level": "2",
  "url": "worksheet-FO1.html#FO1-collective-synthesis",
  "type": "Worksheet Exercise",
  "number": "2.1.6",
  "title": "Collective Synthesis.",
  "body": " Collective Synthesis   Throughout these investigations, your group has examined relationships between differential equations, individual solutions, families of solutions, initial conditions, and the structure of differential equations.    Connect the Ideas   Consider the following diagram.       Differential Equation   Order and Linearity   Family of Solutions   Initial Condition   Particular Solution   Interval of Validity                        Describe the mathematical relationship represented by each arrow in the diagram.     Develop a Shared Understanding   Develop a collective response to the following question.   What does it mean for a function or family of functions to be a solution to a differential equation?   Your response should account for the role of derivatives, intervals, arbitrary constants, and initial conditions.     Looking Forward   Suppose you are given a differential equation but are not given a proposed solution.  How is the task of determining a solution different from the task of verifying a proposed solution?  What mathematical questions would you need to investigate in order to determine a solution?    "
},
{
  "id": "FO1-investigation-2",
  "level": "2",
  "url": "worksheet-FO1.html#FO1-investigation-2",
  "type": "Worksheet Exercise",
  "number": "2.1.7",
  "title": "Extension: What Can We Know About an Unknown Solution?",
  "body": " Extension: What Can We Know About an Unknown Solution?   Suppose that is a solution to the differential equation Four students make claims about the behavior of .   Student A: Every solution must be increasing because its derivative is always nonnegative.   Student B: A solution could be constant because its derivative can equal zero.   Student C: A solution could have a horizontal tangent line without having a local extremum.   Student D: We cannot determine whether a solution is increasing until we know its formula.    Discuss   Individually consider each student's claim before discussing it with your group.  Which claims generate agreement? Which generate disagreement?     Investigate   Without determining a formula for , investigate the following questions.     Can be negative?    Under what conditions can ?    Can those conditions hold throughout an open interval?    Can a strictly increasing function have a horizontal tangent line?        Reach a Consensus   Develop a collective mathematical response to each student's claim.  If a claim is incorrect or imprecise, revise it to make it mathematically accurate.  Distinguish between a derivative being zero at an individual point and a derivative being zero throughout an interval.     Generalize   What information can a differential equation provide about a solution even when the formula for that solution is unknown?    "
},
{
  "id": "FO1-investigation-5",
  "level": "2",
  "url": "worksheet-FO1.html#FO1-investigation-5",
  "type": "Worksheet Exercise",
  "number": "2.1.8",
  "title": "Extension: Have We Changed the Solutions?",
  "body": " Extension: Have We Changed the Solutions?   Consider the following three differential equations.    Equation A  Equation B  Equation C         Three students disagree about the relationships among the equations.   Student A: All three equations have exactly the same solutions because they are algebraically equivalent.   Student B: Dividing by the dependent variable may eliminate solutions.   Student C: Multiplying by the dependent variable must introduce additional solutions.    Discuss   Which arguments initially appear convincing? Identify any disagreements within your group.     Test   Determine whether each function below is a solution to each differential equation on .    Function  Equation A  Equation B  Equation C                               Resolve   Reconsider the three students' claims using your mathematical evidence.  Which claims have you established? Which claims have you disproved? Which claims remain unresolved?     Extend   Determine whether every solution to Equation A must also be a solution to Equation C.  Now consider the reverse relationship. Suppose that a differentiable function satisfies Equation C on an open interval.  Investigate the following two cases.     At a point where , what must be true about ?    At a point where , what can you establish about using differentiability and the behavior of the function near that point?     Use your reasoning to investigate whether Equation C actually has any solutions that are not solutions to Equation A.     Generalize   What precautions should we take when multiplying or dividing a differential equation by an expression involving its dependent variable?    "
},
{
  "id": "FO1-investigation-6",
  "level": "2",
  "url": "worksheet-FO1.html#FO1-investigation-6",
  "type": "Worksheet Exercise",
  "number": "2.1.9",
  "title": "Extension: Reverse-Engineering Differential Equations.",
  "body": " Extension: Reverse-Engineering Differential Equations   Until now, we have generally been given a differential equation and asked to investigate whether a function satisfies it.  We will now reverse this process. Given a function or family of functions, we will construct differential equations that the function or family satisfies.    Construct   Consider the family of functions where is an arbitrary real constant.  Construct a first-order linear differential equation that every member of this family satisfies. Verify your construction.     Change the Structure   Construct two additional differential equations that every member of the same family satisfies.     A second-order linear differential equation.    A first-order nonlinear differential equation.     Verify both constructions.     Compare   Must the three differential equations you constructed have exactly the same collection of solutions?  Investigate the function . Determine whether it satisfies each of your three differential equations.  If your equations do not distinguish between and , modify one of your equations so that it does.     Challenge Another Group   Construct a new family of functions involving an arbitrary constant. Exchange your family with another group.  For the family you receive, construct a differential equation that every member satisfies.  Return your equation to the original group so that they can verify your construction and classify your differential equation.     Generalize   Can the same function satisfy differential equations of different orders?  Can the same function satisfy both linear and nonlinear differential equations?  What do your constructions suggest about the relationship between a differential equation and its collection of solutions?    "
},
{
  "id": "worksheet-FO2",
  "level": "1",
  "url": "worksheet-FO2.html",
  "type": "Worksheet",
  "number": "2.2",
  "title": "FO2: Separation of Variables",
  "body": " FO2: Separation of Variables      I can determine when to use separation of variables to solve a first-order differential equation and appropriately apply the technique to find a solution.     In FO1, we investigated what it means for a function or family of functions to satisfy a differential equation. We will now investigate how the mathematical structure of a differential equation can help us determine its solutions.  Throughout these investigations, attend not only to the computational steps involved in solving differential equations, but also to the mathematical reasoning that justifies those steps.  Everyone should contribute to the mathematical discussions and be prepared to explain the reasoning behind the group's conclusions.      Recognizing Mathematical Structure   Consider the following first-order differential equations.    Equation  Formula  Equation  Formula    A   F     B   G     C   H     D   I     E   J       Recall   Drawing upon your work in FO1, classify the equations as linear or nonlinear.     Investigate   Determine which equations can be expressed in the form For each such equation, identify appropriate functions and .  Consider whether factoring, exponent properties, or other algebraic manipulations reveal a structure that is not immediately apparent.     Compare   Organize the equations into the following four collections.     Linear  Nonlinear    Separable      Not separable      What does your classification suggest about the relationship between linearity and separability?     Evaluate   Consider the following claims.     A differential equation cannot be separable if its right-hand side contains addition.    Every linear first-order differential equation is separable.    A separable differential equation must explicitly contain both and .     Use examples from your investigation to evaluate each claim.     Generalize   Develop a strategy for recognizing separable differential equations. What mathematical features should you examine before attempting to solve an equation?         Why Does Separation Work?   Suppose that is a differentiable function satisfying For now, suppose that throughout the interval under consideration.  Two students propose different approaches to determining a solution.    Student A  Separate the variables to obtain Integrate both sides.    Student B  Divide both sides by to obtain Recognize the left-hand side as the derivative of a composition of functions.      Connect   Use the chain rule to compute Explain how your result relates to Student B's approach.     Investigate   Carry out both students' approaches and compare the resulting relationships between and .  In what sense are the two approaches performing the same mathematical work?     Interpret the Constant   Your solution process should produce a relationship of the form Express explicitly as a function of .  Which values are permissible for the new arbitrary constant? Explain how both positive and negative solutions arise.     Generalize   Suppose that satisfies where throughout the interval under consideration.  Let be an antiderivative of and let be an antiderivative of .  Use the chain rule and integration to justify the relationship      Evaluate   A student describes separation of variables as a technique that works because we can move and to opposite sides of an equation.  Develop a more complete mathematical explanation that accounts for the chain rule, integration, and the restrictions on .         Comparing Solution Processes   Each of the following differential equations is separable, but applying separation of variables leads to different mathematical considerations.    Investigation  Differential Equation    A     B     C     D       Investigate   Distribute the differential equations among your group members.  Apply separation of variables to determine a family of solutions to your assigned equation.  Record restrictions introduced during the solution process, investigate any excluded constant solutions, and verify the resulting relationship through differentiation.     Compare   Share your solution processes and organize your collective results.    Equation  Integrated Relationship  Restrictions  Constant Solutions    A       B       C       D          Investigate Multiple Branches   Investigation C produces a relationship that can describe more than one function. Consider the particular relationship       f(x)=sqrt(x^2+1)  g(x)=-sqrt(x^2+1)        y^2=x^2+1            Identify the explicit functions represented by the two branches. Determine whether each satisfies the original differential equation.     Evaluate Implicit Solutions   Investigation D produces a relationship involving both and .  Without explicitly solving for , use implicit differentiation to verify that the relationship satisfies the differential equation.  Must a solution always be expressed explicitly as ? Justify your conclusion.         Have We Lost Any Solutions?   Recall from FO1 that algebraic manipulation can change the collection of solutions to an equation.  Consider the differential equation Three students begin investigating the equation in different ways.    Student A  Separate the variables.     Student B  Investigate constant solutions by considering     Student C  Separation of variables should automatically produce every solution, so examining constant solutions is unnecessary.      Predict   What assumptions are implicit in Student A's approach? What mathematical purpose might Student B's approach serve?     Investigate Constant Solutions   Determine all constant functions satisfying the original differential equation. Verify each by substitution.  Are these functions permitted in the separated equation?     Solve   Carry out Student A's approach using the partial fraction decomposition   Determine a family of nonconstant solutions. Track the restrictions on the arbitrary constants introduced during your solution process.     Recover Excluded Solutions   One way of expressing the resulting family is   Investigate the following questions.     Is permitted by the original integration process?    Does substituting into the resulting formula produce a solution?    Can every constant solution be recovered from this formula?        Generalize   Reconsider Student C's claim. Distinguish between solutions obtained directly through separation and solutions recovered by examining the original differential equation or resulting formula.  Develop a recommendation for investigating solutions to before dividing by .         What Does an Initial Condition Determine?   In FO1, we investigated the importance of specifying an interval on which a function satisfies a differential equation.  Consider the differential equation Separation of variables applied to nonzero solutions produces the family   Your group will investigate four initial conditions.    Condition A  Condition B  Condition C  Condition D            Predict   Before determining explicit solutions, use the differential equation to predict the initial slope and possible monotonic behavior of each solution.     Investigate   Distribute the initial conditions among your group members. Determine a solution satisfying each condition and identify its maximal interval containing .    Condition  Solution  Maximal Interval    A      B      C      D         Represent   Sketch all four solutions on the coordinate system below. Sketch only the portion of each solution belonging to its maximal interval.                  Evaluate   A student claims that the solution to Condition A has domain Explain the distinction between the domain of the formula and the interval of solution to the initial value problem.     Generalize   Replace the four initial conditions with the general condition .  Express the solution in terms of and determine how its maximal interval depends on whether is positive, negative, or zero.         Developing a Collective Understanding   Draw upon your group's investigations to develop a mathematical explanation of separation of variables.    Connect Structure and Technique   Why does the structure allow us to recover a relationship between and through integration?  Explain the role of the chain rule.     Evaluate a Solution Process   A student describes their solution process as follows.   I separated the variables, integrated both sides, and solved for y. Therefore, I have found every solution to the differential equation.   What additional mathematical considerations might be necessary before accepting this conclusion?     Develop a Strategy   The following diagram identifies several considerations involved in separation of variables.       Recognize Structure   y'=f(x)g(y)    Investigate Zeros   g(y)=0    Separate Variables   g(y)\\neq 0    Integrate   G(y)=F(x)+C    Combine and Verify  Candidate Solutions   Initial Conditions and Intervals                     Use the diagram to develop a strategy for solving an unfamiliar separable differential equation.  Explain why each consideration is mathematically important.     Looking Forward   Consider the differential equation Classify the equation according to its order, linearity, and separability.  What does this example suggest about the need for additional techniques for solving differential equations?         Extension: From Rates to Mathematical Models   Differential equations frequently arise from assumptions about how quantities change.  Consider three quantities whose initial values are all equal to . Their rates of change are described by the following differential equations.    Model  Differential Equation    A     B     C       Interpret   Describe in words how the rate of change depends on the quantity in each model.  What mathematical role does the value play in Models B and C?     Predict   Determine the initial rate of change in each model.  Predict how the quantities will behave over time. Which quantities might approach a limiting value?     Solve   Distribute the models among your group members. Use separation of variables to solve each initial value problem.  For Model B, the following partial fraction decomposition may be useful.   Identify any constant solutions excluded during the solution process.     Compare   The following diagram represents the three solutions for nonnegative time. Identify the model corresponding to each curve.      f(t)=10*exp(0.2*t)  g(t)=50\/(1+4*exp(-0.2*t))  h(t)=50-40*exp(-0.2*t)           1    2    3               Use both the explicit solutions and the original differential equations to justify your identifications.     Interpret the Results   Models B and C approach the same limiting value. Does this mean that they describe the same relationship between a quantity and its rate of change?  Explain how the mathematical structure of each equation influences the behavior of its solutions.         Extension: Reverse-Engineering Separable Equations   Rather than beginning with a differential equation and determining its solutions, your group will construct a differential equation exhibiting specified mathematical properties.  Select or receive one of the following challenges.      Challenge A: Construct a separable differential equation having exactly two constant solutions.     Challenge B: Construct a differential equation that is both separable and nonlinear.     Challenge C: Construct a separable differential equation for which integration produces a logarithmic relationship involving the dependent variable.     Challenge D: Construct a separable differential equation for which different initial conditions produce solutions with different maximal intervals.     Challenge E: Construct a separable differential equation for which integration produces an implicit relationship with multiple possible branches.     Challenge F: Construct a separable differential equation having no constant solutions and involving both the independent and dependent variables.       Construct   Develop a differential equation satisfying your assigned challenge.  Explain how the functions and in your construction produce the desired mathematical properties.     Solve and Verify   Apply separation of variables to determine a family of solutions to your constructed equation.  Investigate constant solutions, identify restrictions introduced during the solution process, and verify your results.     Exchange and Review   Exchange your differential equation and assigned challenge with another group, but do not provide your solution process.  Investigate whether the other group's equation satisfies its assigned challenge. Solve the equation and compare your results with those obtained by the constructing group.     Reflect   How does constructing a differential equation with specified solution properties require different mathematical reasoning from solving a given differential equation?  What connections between the structure of a differential equation and the properties of its solutions became apparent during this investigation?      "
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
  "body": " Recognizing Mathematical Structure   Consider the following first-order differential equations.    Equation  Formula  Equation  Formula    A   F     B   G     C   H     D   I     E   J       Recall   Drawing upon your work in FO1, classify the equations as linear or nonlinear.     Investigate   Determine which equations can be expressed in the form For each such equation, identify appropriate functions and .  Consider whether factoring, exponent properties, or other algebraic manipulations reveal a structure that is not immediately apparent.     Compare   Organize the equations into the following four collections.     Linear  Nonlinear    Separable      Not separable      What does your classification suggest about the relationship between linearity and separability?     Evaluate   Consider the following claims.     A differential equation cannot be separable if its right-hand side contains addition.    Every linear first-order differential equation is separable.    A separable differential equation must explicitly contain both and .     Use examples from your investigation to evaluate each claim.     Generalize   Develop a strategy for recognizing separable differential equations. What mathematical features should you examine before attempting to solve an equation?    "
},
{
  "id": "FO2-investigation-2",
  "level": "2",
  "url": "worksheet-FO2.html#FO2-investigation-2",
  "type": "Worksheet Exercise",
  "number": "2.2.2",
  "title": "Why Does Separation Work?",
  "body": " Why Does Separation Work?   Suppose that is a differentiable function satisfying For now, suppose that throughout the interval under consideration.  Two students propose different approaches to determining a solution.    Student A  Separate the variables to obtain Integrate both sides.    Student B  Divide both sides by to obtain Recognize the left-hand side as the derivative of a composition of functions.      Connect   Use the chain rule to compute Explain how your result relates to Student B's approach.     Investigate   Carry out both students' approaches and compare the resulting relationships between and .  In what sense are the two approaches performing the same mathematical work?     Interpret the Constant   Your solution process should produce a relationship of the form Express explicitly as a function of .  Which values are permissible for the new arbitrary constant? Explain how both positive and negative solutions arise.     Generalize   Suppose that satisfies where throughout the interval under consideration.  Let be an antiderivative of and let be an antiderivative of .  Use the chain rule and integration to justify the relationship      Evaluate   A student describes separation of variables as a technique that works because we can move and to opposite sides of an equation.  Develop a more complete mathematical explanation that accounts for the chain rule, integration, and the restrictions on .    "
},
{
  "id": "FO2-investigation-3",
  "level": "2",
  "url": "worksheet-FO2.html#FO2-investigation-3",
  "type": "Worksheet Exercise",
  "number": "2.2.3",
  "title": "Comparing Solution Processes.",
  "body": " Comparing Solution Processes   Each of the following differential equations is separable, but applying separation of variables leads to different mathematical considerations.    Investigation  Differential Equation    A     B     C     D       Investigate   Distribute the differential equations among your group members.  Apply separation of variables to determine a family of solutions to your assigned equation.  Record restrictions introduced during the solution process, investigate any excluded constant solutions, and verify the resulting relationship through differentiation.     Compare   Share your solution processes and organize your collective results.    Equation  Integrated Relationship  Restrictions  Constant Solutions    A       B       C       D          Investigate Multiple Branches   Investigation C produces a relationship that can describe more than one function. Consider the particular relationship       f(x)=sqrt(x^2+1)  g(x)=-sqrt(x^2+1)        y^2=x^2+1            Identify the explicit functions represented by the two branches. Determine whether each satisfies the original differential equation.     Evaluate Implicit Solutions   Investigation D produces a relationship involving both and .  Without explicitly solving for , use implicit differentiation to verify that the relationship satisfies the differential equation.  Must a solution always be expressed explicitly as ? Justify your conclusion.    "
},
{
  "id": "FO2-investigation-4",
  "level": "2",
  "url": "worksheet-FO2.html#FO2-investigation-4",
  "type": "Worksheet Exercise",
  "number": "2.2.4",
  "title": "Have We Lost Any Solutions?",
  "body": " Have We Lost Any Solutions?   Recall from FO1 that algebraic manipulation can change the collection of solutions to an equation.  Consider the differential equation Three students begin investigating the equation in different ways.    Student A  Separate the variables.     Student B  Investigate constant solutions by considering     Student C  Separation of variables should automatically produce every solution, so examining constant solutions is unnecessary.      Predict   What assumptions are implicit in Student A's approach? What mathematical purpose might Student B's approach serve?     Investigate Constant Solutions   Determine all constant functions satisfying the original differential equation. Verify each by substitution.  Are these functions permitted in the separated equation?     Solve   Carry out Student A's approach using the partial fraction decomposition   Determine a family of nonconstant solutions. Track the restrictions on the arbitrary constants introduced during your solution process.     Recover Excluded Solutions   One way of expressing the resulting family is   Investigate the following questions.     Is permitted by the original integration process?    Does substituting into the resulting formula produce a solution?    Can every constant solution be recovered from this formula?        Generalize   Reconsider Student C's claim. Distinguish between solutions obtained directly through separation and solutions recovered by examining the original differential equation or resulting formula.  Develop a recommendation for investigating solutions to before dividing by .    "
},
{
  "id": "FO2-investigation-5",
  "level": "2",
  "url": "worksheet-FO2.html#FO2-investigation-5",
  "type": "Worksheet Exercise",
  "number": "2.2.5",
  "title": "What Does an Initial Condition Determine?",
  "body": " What Does an Initial Condition Determine?   In FO1, we investigated the importance of specifying an interval on which a function satisfies a differential equation.  Consider the differential equation Separation of variables applied to nonzero solutions produces the family   Your group will investigate four initial conditions.    Condition A  Condition B  Condition C  Condition D            Predict   Before determining explicit solutions, use the differential equation to predict the initial slope and possible monotonic behavior of each solution.     Investigate   Distribute the initial conditions among your group members. Determine a solution satisfying each condition and identify its maximal interval containing .    Condition  Solution  Maximal Interval    A      B      C      D         Represent   Sketch all four solutions on the coordinate system below. Sketch only the portion of each solution belonging to its maximal interval.                  Evaluate   A student claims that the solution to Condition A has domain Explain the distinction between the domain of the formula and the interval of solution to the initial value problem.     Generalize   Replace the four initial conditions with the general condition .  Express the solution in terms of and determine how its maximal interval depends on whether is positive, negative, or zero.    "
},
{
  "id": "FO2-synthesis",
  "level": "2",
  "url": "worksheet-FO2.html#FO2-synthesis",
  "type": "Worksheet Exercise",
  "number": "2.2.6",
  "title": "Developing a Collective Understanding.",
  "body": " Developing a Collective Understanding   Draw upon your group's investigations to develop a mathematical explanation of separation of variables.    Connect Structure and Technique   Why does the structure allow us to recover a relationship between and through integration?  Explain the role of the chain rule.     Evaluate a Solution Process   A student describes their solution process as follows.   I separated the variables, integrated both sides, and solved for y. Therefore, I have found every solution to the differential equation.   What additional mathematical considerations might be necessary before accepting this conclusion?     Develop a Strategy   The following diagram identifies several considerations involved in separation of variables.       Recognize Structure   y'=f(x)g(y)    Investigate Zeros   g(y)=0    Separate Variables   g(y)\\neq 0    Integrate   G(y)=F(x)+C    Combine and Verify  Candidate Solutions   Initial Conditions and Intervals                     Use the diagram to develop a strategy for solving an unfamiliar separable differential equation.  Explain why each consideration is mathematically important.     Looking Forward   Consider the differential equation Classify the equation according to its order, linearity, and separability.  What does this example suggest about the need for additional techniques for solving differential equations?    "
},
{
  "id": "FO2-investigation-models",
  "level": "2",
  "url": "worksheet-FO2.html#FO2-investigation-models",
  "type": "Worksheet Exercise",
  "number": "2.2.7",
  "title": "Extension: From Rates to Mathematical Models.",
  "body": " Extension: From Rates to Mathematical Models   Differential equations frequently arise from assumptions about how quantities change.  Consider three quantities whose initial values are all equal to . Their rates of change are described by the following differential equations.    Model  Differential Equation    A     B     C       Interpret   Describe in words how the rate of change depends on the quantity in each model.  What mathematical role does the value play in Models B and C?     Predict   Determine the initial rate of change in each model.  Predict how the quantities will behave over time. Which quantities might approach a limiting value?     Solve   Distribute the models among your group members. Use separation of variables to solve each initial value problem.  For Model B, the following partial fraction decomposition may be useful.   Identify any constant solutions excluded during the solution process.     Compare   The following diagram represents the three solutions for nonnegative time. Identify the model corresponding to each curve.      f(t)=10*exp(0.2*t)  g(t)=50\/(1+4*exp(-0.2*t))  h(t)=50-40*exp(-0.2*t)           1    2    3               Use both the explicit solutions and the original differential equations to justify your identifications.     Interpret the Results   Models B and C approach the same limiting value. Does this mean that they describe the same relationship between a quantity and its rate of change?  Explain how the mathematical structure of each equation influences the behavior of its solutions.    "
},
{
  "id": "FO2-investigation-6",
  "level": "2",
  "url": "worksheet-FO2.html#FO2-investigation-6",
  "type": "Worksheet Exercise",
  "number": "2.2.8",
  "title": "Extension: Reverse-Engineering Separable Equations.",
  "body": " Extension: Reverse-Engineering Separable Equations   Rather than beginning with a differential equation and determining its solutions, your group will construct a differential equation exhibiting specified mathematical properties.  Select or receive one of the following challenges.      Challenge A: Construct a separable differential equation having exactly two constant solutions.     Challenge B: Construct a differential equation that is both separable and nonlinear.     Challenge C: Construct a separable differential equation for which integration produces a logarithmic relationship involving the dependent variable.     Challenge D: Construct a separable differential equation for which different initial conditions produce solutions with different maximal intervals.     Challenge E: Construct a separable differential equation for which integration produces an implicit relationship with multiple possible branches.     Challenge F: Construct a separable differential equation having no constant solutions and involving both the independent and dependent variables.       Construct   Develop a differential equation satisfying your assigned challenge.  Explain how the functions and in your construction produce the desired mathematical properties.     Solve and Verify   Apply separation of variables to determine a family of solutions to your constructed equation.  Investigate constant solutions, identify restrictions introduced during the solution process, and verify your results.     Exchange and Review   Exchange your differential equation and assigned challenge with another group, but do not provide your solution process.  Investigate whether the other group's equation satisfies its assigned challenge. Solve the equation and compare your results with those obtained by the constructing group.     Reflect   How does constructing a differential equation with specified solution properties require different mathematical reasoning from solving a given differential equation?  What connections between the structure of a differential equation and the properties of its solutions became apparent during this investigation?    "
},
{
  "id": "worksheet-FO3",
  "level": "1",
  "url": "worksheet-FO3.html",
  "type": "Worksheet",
  "number": "2.3",
  "title": "FO3: The Laplace Transform (First-Order Equations)",
  "body": " FO3: The Laplace Transform (First-Order Equations)      I can use the Laplace transform to solve first-order, linear differential equations with or without forcing terms.     In FO2, we developed a technique for determining solutions to differential equations by exploiting relationships between the independent and dependent variables.  We now investigate a technique that changes the mathematical representation of the problem itself. Rather than working directly with a differential equation, we will transform the equation into an algebraic equation, solve that equation, and recover a solution to the original problem.  Throughout these investigations, attend to the relationships between the different representations and the mathematical properties that allow us to move between them.      Changing Mathematical Representations   Recall that the Laplace transform of a function is defined by whenever the improper integral converges.  Consider the following functions.    Function  Formula  Function  Formula    A   D     B   E     C   F       Interpret the Definition   In the definition of the Laplace transform, which variable is the variable of integration?  What role does play during integration? Why is the resulting expression a function of rather than ?     Investigate Convergence   Consider the Laplace transform of .  The following graphs represent the integrand for three different values of .      f(t)=exp(t)  g(t)=1  h(t)=exp(-t)        s=1         s=2         s=3            Determine which of the three corresponding improper integrals converge.  More generally, for which real values of does the Laplace transform of exist?     Compute and Compare   Distribute Functions A through F among your group members. Use the definition, known transform pairs, or properties of the Laplace transform to determine their transforms.    Function  Laplace Transform  Method Used    A      B      C      D      E      F         Connect   Explain how the linearity of the Laplace transform allows you to determine the transform of Function F from the transforms of Functions A and C.     Generalize   Several of the original functions involve exponential or trigonometric expressions, whereas their transforms are rational functions.  Why might changing the representation of a function in this way be useful when solving differential equations?         Where Does the Initial Condition Go?   Suppose that is a continuously differentiable function and that Three students propose expressions for the Laplace transform of .    Student A  Student B  Student C                 Predict   Which expression initially appears most reasonable? Discuss the mathematical reasoning that might lead someone to propose each expression.     Test   Investigate the proposed expressions using the functions For each function, compute directly and compare your result with each student's proposed expression.    Expression                               Why is it important to investigate both functions rather than only the first?     Justify   Begin with the definition Apply integration by parts using   Assume that exists and that Develop a mathematical argument establishing the correct expression for .     Interpret   Identify precisely where the expression enters your mathematical argument.  What mathematical feature of the definition of the Laplace transform accounts for the appearance of the initial value?     Generalize   Explain how the relationship changes the mathematical structure of a differential equation.  Distinguish between differentiating and differentiating .         Two Approaches, One Solution   Consider the initial value problem Your group will investigate two approaches to determining its solution.    Recognize   Classify the differential equation according to its order, linearity, and separability.  Why are both separation of variables and the Laplace transform applicable to this problem?     Investigate   Divide your group into two smaller groups. Each smaller group should investigate one of the following solution processes.     Approach A: Separation of variables  Determine a family of solutions and apply the initial condition.     Approach B: The Laplace transform  Transform the equation, solve for , and recover .          y'+3y=0,\\quad y(0)=4   Separation of Variables  Laplace Transform        y(t)=                       Compare   Explain your solution processes to one another and compare the mathematical operations involved.    Consideration  Approach A  Approach B    Initial operation      Intermediate equation      Use of initial condition      Role of integration      Resulting solution         Generalize   Consider the more general initial value problem where and are real constants.  Use the Laplace transform to determine its solution. Explain the roles of and in both and .     Evaluate   Which technique would your group choose for the original initial value problem?  Does the existence of a shorter solution process make the other technique mathematically less valuable? Explain.         From Algebra Back to Functions   After applying the Laplace transform to a differential equation and solving for , we must recover the original function .  Consider the following four expressions that might arise during this process.    Expression     A       B       C       D         Recognize Structure   Before determining any coefficients, identify an appropriate form for the partial fraction decomposition of each expression.  Explain how the structure of each denominator determines the form of its decomposition.     Investigate   Distribute the four expressions among your group members.  Determine the coefficients in the partial fraction decomposition of your assigned expression and use known transform pairs to recover .  Share your results and explain your solution processes.    Expression  Decomposition     A      B      C      D         Evaluate a Proposed Decomposition   A student proposes decomposing Expression B as Can values of and be found that make this an identity? Justify your conclusion.     Evaluate a Proposed Property   Another student argues that Use known transform pairs to investigate this claim.     Generalize   Why is partial fraction decomposition useful when recovering functions from their Laplace transforms?  Distinguish between an algebraically correct representation of and a representation that makes its inverse transform readily recognizable.         What Does the Forcing Term Change?   Consider the following initial value problems. Each has the initial condition .    Investigation  Differential Equation    A     B     C     D       Predict   What similarities do you expect to observe among the transformed equations?  Which aspects of the transformed equations should depend on the forcing terms?     Solve   Distribute the initial value problems among your group members.  For your assigned problem, carry out the following mathematical work.     Apply the Laplace transform to the differential equation.    Solve the resulting equation for .    Rewrite using recognizable transform pairs.    Recover and verify the initial condition.        Compare   Share your results and organize them in the following table.    Investigation       A       B       C       D       Identify the mathematical features common to all four expressions for .     Change the Leading Coefficient   Now consider the initial value problem One student claims that this problem has the same solution as Investigation A because both equations have the same forcing term.  Use the Laplace transform to solve the new initial value problem and evaluate the student's claim.     Generalize   Consider the general initial value problem where .  Determine an expression for in terms of , , , and .  Explain how your expression accounts for the similarities and differences observed in the preceding investigations.         Where Does the Solution Come From?   Consider the following three initial value problems.    Problem  Differential Equation  Initial Condition    A      B      C      Let , , and denote the corresponding solutions.    Predict   Compare the three initial value problems.  What aspects of Problem C are represented separately by Problems A and B?  Conjecture a mathematical relationship among their solutions.     Investigate   Use the Laplace transform to determine , , and .  Recover the three corresponding solutions and investigate your conjecture.     Represent and Interpret   The following graph represents the three solutions.      f(t)=4*exp(-2*t)  g(t)=3-3*exp(-2*t)  h(t)=3+exp(-2*t)         1    2    3             Identify the curve corresponding to each initial value problem. Explain how the graph illustrates the relationship among the solutions.  What happens to the contribution of the initial condition as ?     Justify   Use the differential equations satisfied by and to establish that satisfies the differential equation in Problem C.  Verify that also satisfies the appropriate initial condition.     Generalize   Recall that the transformed solution to can be expressed as Explain how the two terms account for the separate contributions of the initial condition and the forcing term.         Developing a Collective Understanding   Throughout these investigations, your group has examined the mathematical properties that allow us to transform a differential equation into an algebraic equation and recover a solution to the original problem.    Connect the Representations   Consider the following diagram.       Initial Value Problem   ay'+by=f(t)    y(0)=c    Algebraic Equation   (as+b)Y(s)-ac=F(s)    Transformed Solution   Y(s)=\\frac{F(s)+ac}{as+b}    Solution   y(t)                     Identify the mathematical operation represented by each arrow.  Explain how the properties of the Laplace transform justify these operations.     Evaluate a Solution Process   A student attempts to solve by writing   Identify the mathematical error and explain its effect on the resulting solution.  What initial value problem does the student's expression actually represent?     Develop a Strategy   Develop a concise mathematical strategy for solving an unfamiliar first-order linear differential equation with constant coefficients using the Laplace transform.  Your strategy should account for the initial condition, the forcing term, algebraic manipulation, and verification of the resulting solution.     Looking Forward   Consider the differential equation Explain why neither separation of variables nor the Laplace transform techniques developed thus far immediately produce an explicit solution.  What mathematical information might we nevertheless be able to determine about its solutions?         Extension: Reverse-Engineering an Initial Value Problem   In the preceding investigations, you were given initial value problems and asked to determine their solutions. We now reverse this process.  Your instructor will assign your group one of the following functions.    Function  Formula    A     B     C     D       E       F         Construct in the Time Domain   Determine the initial condition satisfied by your assigned function.  Construct a forcing term so that your function satisfies      Construct in the Transform Domain   Determine the Laplace transform of your assigned function.  Use the relationship to determine the transform of the forcing term.  Recover and compare your result with your earlier construction.     Exchange and Verify   Exchange your constructed initial value problem with another group without providing its solution.  Solve the initial value problem you receive using the Laplace transform.  Return your solution to the constructing group for verification.     Change the Structure   Construct a different forcing term so that your originally assigned function satisfies   Does a particular function uniquely determine a first-order linear differential equation that it satisfies?     Reflect   What relationships between the structure of a solution and the structure of its differential equation became apparent during this investigation?         Extension: Investigating Resonant Forcing   Consider the following initial value problems, each having the initial condition .    Problem  Differential Equation    A     B     C       Predict   All three problems involve exponential forcing terms.  Do you expect the transformed solutions to have the same algebraic structure? Explain your prediction.     Investigate   Distribute the three problems among your group members.  Solve each problem using the Laplace transform and compare the resulting expressions for and .    Problem      A      B      C         Compare Graphically   The following graph represents the three solutions.      f(t)=exp(-t)-exp(-2*t)  g(t)=t*exp(-2*t)  h(t)=exp(-2*t)-exp(-3*t)         1    2    3             Identify the curve corresponding to each initial value problem.  Compare the initial slopes and long-term behaviors of the three solutions.     Generalize   Consider the initial value problem Determine in terms of and .  Investigate separately the cases and . Determine the solution in each case.     Connect the Two Cases   For , your solution should have the form   For a fixed value of , evaluate Compare your result with the solution obtained directly when .     Interpret   Explain how a relationship between the forcing term and the homogeneous solution produces a repeated factor in the transform domain.  Does the appearance of a repeated factor necessarily imply that the solution grows without bound? Use your investigations to justify your response.      "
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
  "body": " Changing Mathematical Representations   Recall that the Laplace transform of a function is defined by whenever the improper integral converges.  Consider the following functions.    Function  Formula  Function  Formula    A   D     B   E     C   F       Interpret the Definition   In the definition of the Laplace transform, which variable is the variable of integration?  What role does play during integration? Why is the resulting expression a function of rather than ?     Investigate Convergence   Consider the Laplace transform of .  The following graphs represent the integrand for three different values of .      f(t)=exp(t)  g(t)=1  h(t)=exp(-t)        s=1         s=2         s=3            Determine which of the three corresponding improper integrals converge.  More generally, for which real values of does the Laplace transform of exist?     Compute and Compare   Distribute Functions A through F among your group members. Use the definition, known transform pairs, or properties of the Laplace transform to determine their transforms.    Function  Laplace Transform  Method Used    A      B      C      D      E      F         Connect   Explain how the linearity of the Laplace transform allows you to determine the transform of Function F from the transforms of Functions A and C.     Generalize   Several of the original functions involve exponential or trigonometric expressions, whereas their transforms are rational functions.  Why might changing the representation of a function in this way be useful when solving differential equations?    "
},
{
  "id": "FO3-investigation-2",
  "level": "2",
  "url": "worksheet-FO3.html#FO3-investigation-2",
  "type": "Worksheet Exercise",
  "number": "2.3.2",
  "title": "Where Does the Initial Condition Go?",
  "body": " Where Does the Initial Condition Go?   Suppose that is a continuously differentiable function and that Three students propose expressions for the Laplace transform of .    Student A  Student B  Student C                 Predict   Which expression initially appears most reasonable? Discuss the mathematical reasoning that might lead someone to propose each expression.     Test   Investigate the proposed expressions using the functions For each function, compute directly and compare your result with each student's proposed expression.    Expression                               Why is it important to investigate both functions rather than only the first?     Justify   Begin with the definition Apply integration by parts using   Assume that exists and that Develop a mathematical argument establishing the correct expression for .     Interpret   Identify precisely where the expression enters your mathematical argument.  What mathematical feature of the definition of the Laplace transform accounts for the appearance of the initial value?     Generalize   Explain how the relationship changes the mathematical structure of a differential equation.  Distinguish between differentiating and differentiating .    "
},
{
  "id": "FO3-investigation-3",
  "level": "2",
  "url": "worksheet-FO3.html#FO3-investigation-3",
  "type": "Worksheet Exercise",
  "number": "2.3.3",
  "title": "Two Approaches, One Solution.",
  "body": " Two Approaches, One Solution   Consider the initial value problem Your group will investigate two approaches to determining its solution.    Recognize   Classify the differential equation according to its order, linearity, and separability.  Why are both separation of variables and the Laplace transform applicable to this problem?     Investigate   Divide your group into two smaller groups. Each smaller group should investigate one of the following solution processes.     Approach A: Separation of variables  Determine a family of solutions and apply the initial condition.     Approach B: The Laplace transform  Transform the equation, solve for , and recover .          y'+3y=0,\\quad y(0)=4   Separation of Variables  Laplace Transform        y(t)=                       Compare   Explain your solution processes to one another and compare the mathematical operations involved.    Consideration  Approach A  Approach B    Initial operation      Intermediate equation      Use of initial condition      Role of integration      Resulting solution         Generalize   Consider the more general initial value problem where and are real constants.  Use the Laplace transform to determine its solution. Explain the roles of and in both and .     Evaluate   Which technique would your group choose for the original initial value problem?  Does the existence of a shorter solution process make the other technique mathematically less valuable? Explain.    "
},
{
  "id": "FO3-investigation-5",
  "level": "2",
  "url": "worksheet-FO3.html#FO3-investigation-5",
  "type": "Worksheet Exercise",
  "number": "2.3.4",
  "title": "From Algebra Back to Functions.",
  "body": " From Algebra Back to Functions   After applying the Laplace transform to a differential equation and solving for , we must recover the original function .  Consider the following four expressions that might arise during this process.    Expression     A       B       C       D         Recognize Structure   Before determining any coefficients, identify an appropriate form for the partial fraction decomposition of each expression.  Explain how the structure of each denominator determines the form of its decomposition.     Investigate   Distribute the four expressions among your group members.  Determine the coefficients in the partial fraction decomposition of your assigned expression and use known transform pairs to recover .  Share your results and explain your solution processes.    Expression  Decomposition     A      B      C      D         Evaluate a Proposed Decomposition   A student proposes decomposing Expression B as Can values of and be found that make this an identity? Justify your conclusion.     Evaluate a Proposed Property   Another student argues that Use known transform pairs to investigate this claim.     Generalize   Why is partial fraction decomposition useful when recovering functions from their Laplace transforms?  Distinguish between an algebraically correct representation of and a representation that makes its inverse transform readily recognizable.    "
},
{
  "id": "FO3-investigation-4",
  "level": "2",
  "url": "worksheet-FO3.html#FO3-investigation-4",
  "type": "Worksheet Exercise",
  "number": "2.3.5",
  "title": "What Does the Forcing Term Change?",
  "body": " What Does the Forcing Term Change?   Consider the following initial value problems. Each has the initial condition .    Investigation  Differential Equation    A     B     C     D       Predict   What similarities do you expect to observe among the transformed equations?  Which aspects of the transformed equations should depend on the forcing terms?     Solve   Distribute the initial value problems among your group members.  For your assigned problem, carry out the following mathematical work.     Apply the Laplace transform to the differential equation.    Solve the resulting equation for .    Rewrite using recognizable transform pairs.    Recover and verify the initial condition.        Compare   Share your results and organize them in the following table.    Investigation       A       B       C       D       Identify the mathematical features common to all four expressions for .     Change the Leading Coefficient   Now consider the initial value problem One student claims that this problem has the same solution as Investigation A because both equations have the same forcing term.  Use the Laplace transform to solve the new initial value problem and evaluate the student's claim.     Generalize   Consider the general initial value problem where .  Determine an expression for in terms of , , , and .  Explain how your expression accounts for the similarities and differences observed in the preceding investigations.    "
},
{
  "id": "FO3-investigation-contributions",
  "level": "2",
  "url": "worksheet-FO3.html#FO3-investigation-contributions",
  "type": "Worksheet Exercise",
  "number": "2.3.6",
  "title": "Where Does the Solution Come From?",
  "body": " Where Does the Solution Come From?   Consider the following three initial value problems.    Problem  Differential Equation  Initial Condition    A      B      C      Let , , and denote the corresponding solutions.    Predict   Compare the three initial value problems.  What aspects of Problem C are represented separately by Problems A and B?  Conjecture a mathematical relationship among their solutions.     Investigate   Use the Laplace transform to determine , , and .  Recover the three corresponding solutions and investigate your conjecture.     Represent and Interpret   The following graph represents the three solutions.      f(t)=4*exp(-2*t)  g(t)=3-3*exp(-2*t)  h(t)=3+exp(-2*t)         1    2    3             Identify the curve corresponding to each initial value problem. Explain how the graph illustrates the relationship among the solutions.  What happens to the contribution of the initial condition as ?     Justify   Use the differential equations satisfied by and to establish that satisfies the differential equation in Problem C.  Verify that also satisfies the appropriate initial condition.     Generalize   Recall that the transformed solution to can be expressed as Explain how the two terms account for the separate contributions of the initial condition and the forcing term.    "
},
{
  "id": "FO3-synthesis",
  "level": "2",
  "url": "worksheet-FO3.html#FO3-synthesis",
  "type": "Worksheet Exercise",
  "number": "2.3.7",
  "title": "Developing a Collective Understanding.",
  "body": " Developing a Collective Understanding   Throughout these investigations, your group has examined the mathematical properties that allow us to transform a differential equation into an algebraic equation and recover a solution to the original problem.    Connect the Representations   Consider the following diagram.       Initial Value Problem   ay'+by=f(t)    y(0)=c    Algebraic Equation   (as+b)Y(s)-ac=F(s)    Transformed Solution   Y(s)=\\frac{F(s)+ac}{as+b}    Solution   y(t)                     Identify the mathematical operation represented by each arrow.  Explain how the properties of the Laplace transform justify these operations.     Evaluate a Solution Process   A student attempts to solve by writing   Identify the mathematical error and explain its effect on the resulting solution.  What initial value problem does the student's expression actually represent?     Develop a Strategy   Develop a concise mathematical strategy for solving an unfamiliar first-order linear differential equation with constant coefficients using the Laplace transform.  Your strategy should account for the initial condition, the forcing term, algebraic manipulation, and verification of the resulting solution.     Looking Forward   Consider the differential equation Explain why neither separation of variables nor the Laplace transform techniques developed thus far immediately produce an explicit solution.  What mathematical information might we nevertheless be able to determine about its solutions?    "
},
{
  "id": "FO3-investigation-6",
  "level": "2",
  "url": "worksheet-FO3.html#FO3-investigation-6",
  "type": "Worksheet Exercise",
  "number": "2.3.8",
  "title": "Extension: Reverse-Engineering an Initial Value Problem.",
  "body": " Extension: Reverse-Engineering an Initial Value Problem   In the preceding investigations, you were given initial value problems and asked to determine their solutions. We now reverse this process.  Your instructor will assign your group one of the following functions.    Function  Formula    A     B     C     D       E       F         Construct in the Time Domain   Determine the initial condition satisfied by your assigned function.  Construct a forcing term so that your function satisfies      Construct in the Transform Domain   Determine the Laplace transform of your assigned function.  Use the relationship to determine the transform of the forcing term.  Recover and compare your result with your earlier construction.     Exchange and Verify   Exchange your constructed initial value problem with another group without providing its solution.  Solve the initial value problem you receive using the Laplace transform.  Return your solution to the constructing group for verification.     Change the Structure   Construct a different forcing term so that your originally assigned function satisfies   Does a particular function uniquely determine a first-order linear differential equation that it satisfies?     Reflect   What relationships between the structure of a solution and the structure of its differential equation became apparent during this investigation?    "
},
{
  "id": "FO3-investigation-resonance",
  "level": "2",
  "url": "worksheet-FO3.html#FO3-investigation-resonance",
  "type": "Worksheet Exercise",
  "number": "2.3.9",
  "title": "Extension: Investigating Resonant Forcing.",
  "body": " Extension: Investigating Resonant Forcing   Consider the following initial value problems, each having the initial condition .    Problem  Differential Equation    A     B     C       Predict   All three problems involve exponential forcing terms.  Do you expect the transformed solutions to have the same algebraic structure? Explain your prediction.     Investigate   Distribute the three problems among your group members.  Solve each problem using the Laplace transform and compare the resulting expressions for and .    Problem      A      B      C         Compare Graphically   The following graph represents the three solutions.      f(t)=exp(-t)-exp(-2*t)  g(t)=t*exp(-2*t)  h(t)=exp(-2*t)-exp(-3*t)         1    2    3             Identify the curve corresponding to each initial value problem.  Compare the initial slopes and long-term behaviors of the three solutions.     Generalize   Consider the initial value problem Determine in terms of and .  Investigate separately the cases and . Determine the solution in each case.     Connect the Two Cases   For , your solution should have the form   For a fixed value of , evaluate Compare your result with the solution obtained directly when .     Interpret   Explain how a relationship between the forcing term and the homogeneous solution produces a repeated factor in the transform domain.  Does the appearance of a repeated factor necessarily imply that the solution grows without bound? Use your investigations to justify your response.    "
},
{
  "id": "worksheet-FO4",
  "level": "1",
  "url": "worksheet-FO4.html",
  "type": "Worksheet",
  "number": "2.4",
  "title": "FO4: Slope Fields",
  "body": " FO4: Slope Fields      I can use a slope field to analyze the behaviors of solutions to a first-order differential equation.     In FO2 and FO3, we developed techniques for determining explicit formulas for solutions to differential equations. However, determining an explicit formula is not always possible or necessary.  A differential equation describes relationships between quantities and their rates of change. Even when we cannot recover an explicit formula for a quantity, information about its rate of change may allow us to reason about its behavior.  Throughout these investigations, your group will develop graphical representations, formulate conjectures about solutions, and construct mathematical arguments supporting those conjectures.      From Local Rates to a Slope Field   Consider the differential equation Although we do not know an explicit formula for a solution, the differential equation provides information about the derivative of any solution passing through a particular point.    Interpret   Suppose that is a solution satisfying .  Determine . What does this tell you about the graph of near ? What information remains unknown?     Predict   Without computing slopes at individual points, identify regions of the coordinate plane in which solutions must have positive, negative, or zero derivatives.  Justify your predictions using the differential equation.     Construct   Distribute the integer-coordinate points on the following grid among your group members.  At each assigned point, determine the slope of a solution passing through that point. Represent this slope using a short line segment centered at the point.                  Combine your results to produce a shared graphical representation of the differential equation.     Recognize Structure   Identify collections of points at which your line segments have identical slopes.  Use the differential equation to explain why these patterns occur.     Generalize   A graphical representation of a first-order differential equation consisting of short line segments indicating the slopes of possible solutions is called a slope field .  Explain what an individual segment represents and what the collection of segments represents.  Does the slope field itself represent a solution to the differential equation? Explain.         Reading a Slope Field   The following slope field represents a first-order differential equation. Initially, investigate the slope field without using an algebraic representation of the differential equation.      f(x,y)=x-y                  Observe   Identify regions of the coordinate plane in which solution curves must increase or decrease.  Identify points at which solutions must have horizontal tangents.     Construct   Sketch possible solution curves satisfying each of the following initial conditions.     Your curves should be consistent with the local slope information provided by the field.     Compare   Compare the behaviors of your three solution curves.  Does each curve initially increase, decrease, or have a horizontal tangent? Does this behavior appear to change as increases?     Connect   The slope field corresponds to the differential equation Use this equation to justify your earlier observations about the signs of the derivatives.  Determine the equation of the curve consisting of points at which the slope is zero.     Distinguish   A student argues that the line is a solution because all slope segments centered on that line are horizontal.  Evaluate the student's claim graphically and algebraically.         Comparing the Structure of Slope Fields   Consider the following four slope fields. Investigate the relationships between their graphical structures and the differential equations they represent.       Slope Field A      f(x,y)=x                  Slope Field B      f(x,y)=y                    Slope Field C      f(x,y)=x*y                  Slope Field D      f(x,y)=x+y                     Investigate   For each slope field, identify patterns involving collections of segments with identical slopes.  Identify where slopes are positive, negative, and zero.     Match and Justify   Match each slope field with one of the following differential equations.          Justify each match using a mathematical feature of the corresponding slope field.     Generalize   Describe graphical characteristics that you would expect to observe in slope fields corresponding to differential equations of the following forms.     Explain why these characteristics arise.         From a Slope Field to a Solution Curve   Consider the following three slope fields. In each field, we are interested in a solution satisfying the initial condition        Field A      f(x,y)=2-y       (0,1)                Field B      f(x,y)=y       (0,1)                Field C      f(x,y)=1       (0,1)                   Predict   Estimate the slope of each solution at the initial point.  Do you expect the three solutions to behave similarly as increases? Explain.     Construct   Sketch the solution satisfying the initial condition on each of the three slope fields.  Attend to how the slope changes as you move along each solution curve.     Compare   Complete the following table using your graphical constructions.    Property  Field A  Field B  Field C    Initial value       Initial slope       Increasing or decreasing       Concavity       Possible long-term behavior          Connect   The three slope fields correspond to the differential equations Match each equation with its corresponding slope field.  Explain how each equation accounts for the behavior of its solution as increases.     Generalize   All three solutions have the same initial value and initial slope.  Explain why this information alone is insufficient to determine the subsequent behavior of a solution.  What additional information is provided by the differential equation?         Horizontal Tangents and Constant Solutions   Consider the slope fields corresponding to the differential equations Each slope field contains a collection of points at which the slope is zero.            f(x,y)=x                       f(x,y)=x^2                       f(x,y)=2-y                     Identify   For each differential equation, determine the collection of points at which a solution must have a horizontal tangent.  Compare these collections of points graphically.     Construct   For each of the first two slope fields, sketch a solution satisfying .  For the third slope field, sketch a solution satisfying .  Compare the behaviors of these solutions near their initial points.     Evaluate   A student makes the following claim:   If a solution has a horizontal tangent at a point, then the solution has a local extremum at that point.   Use your graphical constructions to evaluate the student's claim. Explain the role played by the sign of the derivative on either side of the point.     Distinguish   Which of the three differential equations admits a constant solution?  Verify your conclusion by substituting an appropriate constant function into the differential equation.     Generalize   Consider a differential equation of the form What must be true about throughout an interval for to be a solution on that interval?  Explain why knowing that at a single point is insufficient.         Investigating Concavity   The sign of provides information about whether a solution is increasing or decreasing.  We now investigate how changes in the derivative provide information about the concavity of a solution.  Consider the differential equation     Predict   Consider solutions passing through the points , , and .  Use the slope field from Investigation 2 to conjecture the concavity of each solution near its specified point.     Develop   Differentiate both sides of with respect to .  Use the original differential equation to eliminate from the resulting expression.  Express entirely in terms of and .     Analyze   Complete the following table.    Point    Local Behavior                      Compare your conclusions with your graphical predictions.     Represent   The following slope field contains two dashed lines.      f(x,y)=x-y  g(x)=x  h(x)=x-1         A    B              Identify which line consists of points where and which consists of points where .  Label the resulting regions according to whether solutions increase or decrease and are concave up or concave down.     Generalize   Suppose that a differential equation has the form where is continuously differentiable.  Use the chain rule to establish that   Explain how this relationship allows us to investigate concavity without explicitly determining a solution.         Developing a Collective Understanding   Consider the nonlinear differential equation Although the solution techniques developed in FO2 and FO3 do not immediately produce an explicit formula, we can investigate the behaviors of its solutions.      f(x,y)=x-y^2                  Classify   Explain why the differential equation is neither linear nor separable.  Why does this prevent us from directly applying the solution techniques developed in FO2 and FO3?     Analyze   Determine the collection of points at which solutions have horizontal tangents.  Identify regions of the coordinate plane in which solutions increase or decrease.  Relate your conclusions to features of the slope field.     Investigate   Sketch possible solutions satisfying the initial conditions   Determine the initial slope and initial concavity of each solution.  Compare these results with your graphical constructions.     Evaluate   A student argues that is a solution because it passes through points at which the slope field contains horizontal segments.  Evaluate the student's claim using the differential equation.     Synthesize   Explain the relationships among a differential equation, its slope field, an initial condition, and a solution curve.  Distinguish between information that can be determined algebraically and information that can only be conjectured from the displayed portion of a slope field.     Looking Forward   Suppose that the derivative of a solution depends only on the value of the solution itself, so that   What features of the corresponding slope field might allow us to describe solution behaviors without constructing the entire field?         Extension: Evaluating Candidate Solutions   The following graphic contains a slope field and four proposed solution curves.      f(x,y)=x  g1(x)=x^2\/2-2  g2(x)=-x^2\/2+2  g3(x)=x^2\/2-1\/2  g4(x)=x\/2+1           A    B    C    D                   Evaluate   Determine which curves appear consistent with the slope field and which do not.  For each inconsistent curve, identify a point or region illustrating the inconsistency.     Justify   The slope field corresponds to , and the proposed solution curves are given by the following functions.    Curve  Function    A     B     C     D     Determine algebraically which functions satisfy the differential equation.     Investigate   Consider the differential equations   Suppose that a slope field is constructed using only points with integer coordinates.  Explain why these two differential equations produce identical slope segments at all sampled points.  Do the equations have the same family of solutions? Justify your conclusion.     Generalize   Explain why a graphical representation may provide compelling evidence that a function is a solution without establishing that it satisfies the differential equation throughout an interval.         Extension: Existence and Uniqueness   Consider the following two initial value problems.          Problem A      f(x,y)=y       (0,0)              Problem B      f(x,y)=3*abs(y)^(2\/3)       (0,0)                 Predict   Sketch possible solution curves satisfying the initial condition in each slope field.  Does each slope field appear to determine exactly one solution through the initial point?     Investigate Problem A   Use a solution technique from FO2 or FO3 to determine the solution to Problem A.  Explain why no other member of the corresponding solution family satisfies the initial condition.     Investigate Problem B   Verify that both satisfy Problem B.  Sketch both solutions on the corresponding slope field.  Explain why their intersection does not contradict the local slope information.     Connect   Let denote the right-hand side of each differential equation.  Determine for each equation.  Investigate the continuity of and near the initial point.  Relate your conclusions to the existence and uniqueness theorem discussed in the notes.     Generalize   Evaluate the following claim:   Because a slope field assigns exactly one slope to each point, exactly one solution must pass through each point.   Distinguish between uniqueness of a slope and uniqueness of a solution.         Extension: Reverse-Engineering Slope Fields   In the preceding investigations, we constructed or analyzed slope fields corresponding to given differential equations.  We now reverse this process by constructing differential equations whose slope fields exhibit specified mathematical characteristics.    Construct   Construct a first-order differential equation satisfying each of the following descriptions.     Slopes are identical along vertical lines, and slopes are zero when .    Slopes are identical along horizontal lines, and slopes are positive below and negative above it.    Slopes are zero along both coordinate axes, positive in Quadrants I and III, and negative in Quadrants II and IV.    Slopes are zero along , positive above this curve, and negative below it.        Represent   Select one of your constructed differential equations and sketch a corresponding slope field on the following grid.                     Exchange and Review   Exchange your slope field with another group without providing the differential equation.  Construct a differential equation that is consistent with the slope field you receive.  Compare your construction with the original equation.     Extend   Suppose that a differential equation satisfies one of the original descriptions.  Investigate whether the equation satisfies the same description.  Which graphical characteristics are preserved? Which are changed?     Reflect   Distinguish between determining a differential equation from complete information about its slopes and constructing one from qualitative information about its slope field.      "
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
  "title": "From Local Rates to a Slope Field.",
  "body": " From Local Rates to a Slope Field   Consider the differential equation Although we do not know an explicit formula for a solution, the differential equation provides information about the derivative of any solution passing through a particular point.    Interpret   Suppose that is a solution satisfying .  Determine . What does this tell you about the graph of near ? What information remains unknown?     Predict   Without computing slopes at individual points, identify regions of the coordinate plane in which solutions must have positive, negative, or zero derivatives.  Justify your predictions using the differential equation.     Construct   Distribute the integer-coordinate points on the following grid among your group members.  At each assigned point, determine the slope of a solution passing through that point. Represent this slope using a short line segment centered at the point.                  Combine your results to produce a shared graphical representation of the differential equation.     Recognize Structure   Identify collections of points at which your line segments have identical slopes.  Use the differential equation to explain why these patterns occur.     Generalize   A graphical representation of a first-order differential equation consisting of short line segments indicating the slopes of possible solutions is called a slope field .  Explain what an individual segment represents and what the collection of segments represents.  Does the slope field itself represent a solution to the differential equation? Explain.    "
},
{
  "id": "FO4-investigation-2",
  "level": "2",
  "url": "worksheet-FO4.html#FO4-investigation-2",
  "type": "Worksheet Exercise",
  "number": "2.4.2",
  "title": "Reading a Slope Field.",
  "body": " Reading a Slope Field   The following slope field represents a first-order differential equation. Initially, investigate the slope field without using an algebraic representation of the differential equation.      f(x,y)=x-y                  Observe   Identify regions of the coordinate plane in which solution curves must increase or decrease.  Identify points at which solutions must have horizontal tangents.     Construct   Sketch possible solution curves satisfying each of the following initial conditions.     Your curves should be consistent with the local slope information provided by the field.     Compare   Compare the behaviors of your three solution curves.  Does each curve initially increase, decrease, or have a horizontal tangent? Does this behavior appear to change as increases?     Connect   The slope field corresponds to the differential equation Use this equation to justify your earlier observations about the signs of the derivatives.  Determine the equation of the curve consisting of points at which the slope is zero.     Distinguish   A student argues that the line is a solution because all slope segments centered on that line are horizontal.  Evaluate the student's claim graphically and algebraically.    "
},
{
  "id": "FO4-investigation-3",
  "level": "2",
  "url": "worksheet-FO4.html#FO4-investigation-3",
  "type": "Worksheet Exercise",
  "number": "2.4.3",
  "title": "Comparing the Structure of Slope Fields.",
  "body": " Comparing the Structure of Slope Fields   Consider the following four slope fields. Investigate the relationships between their graphical structures and the differential equations they represent.       Slope Field A      f(x,y)=x                  Slope Field B      f(x,y)=y                    Slope Field C      f(x,y)=x*y                  Slope Field D      f(x,y)=x+y                     Investigate   For each slope field, identify patterns involving collections of segments with identical slopes.  Identify where slopes are positive, negative, and zero.     Match and Justify   Match each slope field with one of the following differential equations.          Justify each match using a mathematical feature of the corresponding slope field.     Generalize   Describe graphical characteristics that you would expect to observe in slope fields corresponding to differential equations of the following forms.     Explain why these characteristics arise.    "
},
{
  "id": "FO4-investigation-4",
  "level": "2",
  "url": "worksheet-FO4.html#FO4-investigation-4",
  "type": "Worksheet Exercise",
  "number": "2.4.4",
  "title": "From a Slope Field to a Solution Curve.",
  "body": " From a Slope Field to a Solution Curve   Consider the following three slope fields. In each field, we are interested in a solution satisfying the initial condition        Field A      f(x,y)=2-y       (0,1)                Field B      f(x,y)=y       (0,1)                Field C      f(x,y)=1       (0,1)                   Predict   Estimate the slope of each solution at the initial point.  Do you expect the three solutions to behave similarly as increases? Explain.     Construct   Sketch the solution satisfying the initial condition on each of the three slope fields.  Attend to how the slope changes as you move along each solution curve.     Compare   Complete the following table using your graphical constructions.    Property  Field A  Field B  Field C    Initial value       Initial slope       Increasing or decreasing       Concavity       Possible long-term behavior          Connect   The three slope fields correspond to the differential equations Match each equation with its corresponding slope field.  Explain how each equation accounts for the behavior of its solution as increases.     Generalize   All three solutions have the same initial value and initial slope.  Explain why this information alone is insufficient to determine the subsequent behavior of a solution.  What additional information is provided by the differential equation?    "
},
{
  "id": "FO4-investigation-horizontal",
  "level": "2",
  "url": "worksheet-FO4.html#FO4-investigation-horizontal",
  "type": "Worksheet Exercise",
  "number": "2.4.5",
  "title": "Horizontal Tangents and Constant Solutions.",
  "body": " Horizontal Tangents and Constant Solutions   Consider the slope fields corresponding to the differential equations Each slope field contains a collection of points at which the slope is zero.            f(x,y)=x                       f(x,y)=x^2                       f(x,y)=2-y                     Identify   For each differential equation, determine the collection of points at which a solution must have a horizontal tangent.  Compare these collections of points graphically.     Construct   For each of the first two slope fields, sketch a solution satisfying .  For the third slope field, sketch a solution satisfying .  Compare the behaviors of these solutions near their initial points.     Evaluate   A student makes the following claim:   If a solution has a horizontal tangent at a point, then the solution has a local extremum at that point.   Use your graphical constructions to evaluate the student's claim. Explain the role played by the sign of the derivative on either side of the point.     Distinguish   Which of the three differential equations admits a constant solution?  Verify your conclusion by substituting an appropriate constant function into the differential equation.     Generalize   Consider a differential equation of the form What must be true about throughout an interval for to be a solution on that interval?  Explain why knowing that at a single point is insufficient.    "
},
{
  "id": "FO4-investigation-concavity",
  "level": "2",
  "url": "worksheet-FO4.html#FO4-investigation-concavity",
  "type": "Worksheet Exercise",
  "number": "2.4.6",
  "title": "Investigating Concavity.",
  "body": " Investigating Concavity   The sign of provides information about whether a solution is increasing or decreasing.  We now investigate how changes in the derivative provide information about the concavity of a solution.  Consider the differential equation     Predict   Consider solutions passing through the points , , and .  Use the slope field from Investigation 2 to conjecture the concavity of each solution near its specified point.     Develop   Differentiate both sides of with respect to .  Use the original differential equation to eliminate from the resulting expression.  Express entirely in terms of and .     Analyze   Complete the following table.    Point    Local Behavior                      Compare your conclusions with your graphical predictions.     Represent   The following slope field contains two dashed lines.      f(x,y)=x-y  g(x)=x  h(x)=x-1         A    B              Identify which line consists of points where and which consists of points where .  Label the resulting regions according to whether solutions increase or decrease and are concave up or concave down.     Generalize   Suppose that a differential equation has the form where is continuously differentiable.  Use the chain rule to establish that   Explain how this relationship allows us to investigate concavity without explicitly determining a solution.    "
},
{
  "id": "FO4-synthesis",
  "level": "2",
  "url": "worksheet-FO4.html#FO4-synthesis",
  "type": "Worksheet Exercise",
  "number": "2.4.7",
  "title": "Developing a Collective Understanding.",
  "body": " Developing a Collective Understanding   Consider the nonlinear differential equation Although the solution techniques developed in FO2 and FO3 do not immediately produce an explicit formula, we can investigate the behaviors of its solutions.      f(x,y)=x-y^2                  Classify   Explain why the differential equation is neither linear nor separable.  Why does this prevent us from directly applying the solution techniques developed in FO2 and FO3?     Analyze   Determine the collection of points at which solutions have horizontal tangents.  Identify regions of the coordinate plane in which solutions increase or decrease.  Relate your conclusions to features of the slope field.     Investigate   Sketch possible solutions satisfying the initial conditions   Determine the initial slope and initial concavity of each solution.  Compare these results with your graphical constructions.     Evaluate   A student argues that is a solution because it passes through points at which the slope field contains horizontal segments.  Evaluate the student's claim using the differential equation.     Synthesize   Explain the relationships among a differential equation, its slope field, an initial condition, and a solution curve.  Distinguish between information that can be determined algebraically and information that can only be conjectured from the displayed portion of a slope field.     Looking Forward   Suppose that the derivative of a solution depends only on the value of the solution itself, so that   What features of the corresponding slope field might allow us to describe solution behaviors without constructing the entire field?    "
},
{
  "id": "FO4-investigation-5",
  "level": "2",
  "url": "worksheet-FO4.html#FO4-investigation-5",
  "type": "Worksheet Exercise",
  "number": "2.4.8",
  "title": "Extension: Evaluating Candidate Solutions.",
  "body": " Extension: Evaluating Candidate Solutions   The following graphic contains a slope field and four proposed solution curves.      f(x,y)=x  g1(x)=x^2\/2-2  g2(x)=-x^2\/2+2  g3(x)=x^2\/2-1\/2  g4(x)=x\/2+1           A    B    C    D                   Evaluate   Determine which curves appear consistent with the slope field and which do not.  For each inconsistent curve, identify a point or region illustrating the inconsistency.     Justify   The slope field corresponds to , and the proposed solution curves are given by the following functions.    Curve  Function    A     B     C     D     Determine algebraically which functions satisfy the differential equation.     Investigate   Consider the differential equations   Suppose that a slope field is constructed using only points with integer coordinates.  Explain why these two differential equations produce identical slope segments at all sampled points.  Do the equations have the same family of solutions? Justify your conclusion.     Generalize   Explain why a graphical representation may provide compelling evidence that a function is a solution without establishing that it satisfies the differential equation throughout an interval.    "
},
{
  "id": "FO4-investigation-uniqueness",
  "level": "2",
  "url": "worksheet-FO4.html#FO4-investigation-uniqueness",
  "type": "Worksheet Exercise",
  "number": "2.4.9",
  "title": "Extension: Existence and Uniqueness.",
  "body": " Extension: Existence and Uniqueness   Consider the following two initial value problems.          Problem A      f(x,y)=y       (0,0)              Problem B      f(x,y)=3*abs(y)^(2\/3)       (0,0)                 Predict   Sketch possible solution curves satisfying the initial condition in each slope field.  Does each slope field appear to determine exactly one solution through the initial point?     Investigate Problem A   Use a solution technique from FO2 or FO3 to determine the solution to Problem A.  Explain why no other member of the corresponding solution family satisfies the initial condition.     Investigate Problem B   Verify that both satisfy Problem B.  Sketch both solutions on the corresponding slope field.  Explain why their intersection does not contradict the local slope information.     Connect   Let denote the right-hand side of each differential equation.  Determine for each equation.  Investigate the continuity of and near the initial point.  Relate your conclusions to the existence and uniqueness theorem discussed in the notes.     Generalize   Evaluate the following claim:   Because a slope field assigns exactly one slope to each point, exactly one solution must pass through each point.   Distinguish between uniqueness of a slope and uniqueness of a solution.    "
},
{
  "id": "FO4-investigation-6",
  "level": "2",
  "url": "worksheet-FO4.html#FO4-investigation-6",
  "type": "Worksheet Exercise",
  "number": "2.4.10",
  "title": "Extension: Reverse-Engineering Slope Fields.",
  "body": " Extension: Reverse-Engineering Slope Fields   In the preceding investigations, we constructed or analyzed slope fields corresponding to given differential equations.  We now reverse this process by constructing differential equations whose slope fields exhibit specified mathematical characteristics.    Construct   Construct a first-order differential equation satisfying each of the following descriptions.     Slopes are identical along vertical lines, and slopes are zero when .    Slopes are identical along horizontal lines, and slopes are positive below and negative above it.    Slopes are zero along both coordinate axes, positive in Quadrants I and III, and negative in Quadrants II and IV.    Slopes are zero along , positive above this curve, and negative below it.        Represent   Select one of your constructed differential equations and sketch a corresponding slope field on the following grid.                     Exchange and Review   Exchange your slope field with another group without providing the differential equation.  Construct a differential equation that is consistent with the slope field you receive.  Compare your construction with the original equation.     Extend   Suppose that a differential equation satisfies one of the original descriptions.  Investigate whether the equation satisfies the same description.  Which graphical characteristics are preserved? Which are changed?     Reflect   Distinguish between determining a differential equation from complete information about its slopes and constructing one from qualitative information about its slope field.    "
},
{
  "id": "worksheet-FO5",
  "level": "1",
  "url": "worksheet-FO5.html",
  "type": "Worksheet",
  "number": "2.5",
  "title": "FO5: Equilibrium Solutions &amp; Autonomous Equations",
  "body": " FO5: Equilibrium Solutions & Autonomous Equations      I can determine the equilibrium solutions of autonomous differential equations and use a phase line (and associated terminology) to describe their behavior.     In our previous investigations, we used slope fields to reason about the behavior of solutions to differential equations without determining explicit formulas for those solutions.  We will now investigate a class of differential equations for which much of this qualitative information can be represented using a single number line.  Our central question is the following: How does the relationship between a quantity and its rate of change determine its long-term behavior?   Throughout these investigations, your group should develop shared mathematical representations, formulate conjectures, and construct arguments supporting those conjectures. Everyone should be prepared to explain the reasoning behind the group's conclusions.        Recognizing Autonomous Differential Equations   Consider the following six differential equations and their associated slope fields.    A:   B:   C:     D:   E:   F:         f1(t,y)=t+y  f2(t,y)=y^2-4  f3(t,y)=3  f4(t,y)=t*y  f5(t,y)=y-2  f6(t,y)=t-2       Field 1       Field 2       Field 3       Field 4       Field 5       Field 6                Recognize   Identify the autonomous differential equations and match them with their corresponding slope fields.  What graphical characteristic is shared by all of these slope fields? Explain why this characteristic follows from the algebraic structure of an autonomous differential equation.     Generalize   Suppose is a solution to . Let be a constant and define   Use the chain rule to establish that also satisfies the differential equation wherever it is defined.  Interpret this result graphically.           From Slope Fields to Phase Lines   Consider the autonomous differential equation        f(t,y)=y*(4-y)                             ${k}     y              Observe   Identify the equilibrium solutions suggested by the slope field. Verify these solutions algebraically.  Explain why finding the zeros of the rate function determines all equilibrium solutions.     Investigate   Distribute the following initial conditions among your group members:   Sketch the corresponding solution curves directly on the slope field. Compare their increasing and decreasing behavior.     Represent   On the vertical number line, mark the equilibrium values and draw arrows indicating the direction in which solutions evolve.  Explain how the sign of determines the direction of each arrow.     Evaluate   A student claims that a phase line contains all of the information contained in the slope field of an autonomous differential equation.  Evaluate this claim. What information is preserved, and what information is lost?           Classifying Equilibrium Solutions   The following phase lines illustrate four possible patterns of behavior near an isolated equilibrium value .           c     A       c     B       c     C       c     D                Investigate   For each phase line, imagine a solution whose initial value is slightly greater than and another whose initial value is slightly less than .  Describe whether each solution moves toward or away from the equilibrium as time increases.     Classify   Use your observations to match each phase line with the appropriate classification:     A source repels nearby solutions on both sides.    A sink attracts nearby solutions on both sides.    A node , or semistable equilibrium, attracts nearby solutions on one side and repels nearby solutions on the other.        Connect   Return to the logistic differential equation .  Classify each equilibrium solution. Support your classifications using both the slope field and the phase line constructed in the preceding investigation.     Interpret   Suppose a quantity is initially at an equilibrium value, but a small disturbance changes its value.  Which classification suggests that the quantity will return toward its original value? Which suggests that the disturbance will grow?  Why does the direction of the disturbance matter for a node?           Developing the Derivative Test   Constructing a phase line requires us to determine the sign of the rate function on either side of an equilibrium value. We will investigate whether differentiation provides a more efficient way to classify equilibrium solutions.  Consider the following autonomous differential equations. Each has an equilibrium solution .    Investigate   Distribute the differential equations among your group members.  For each equation, determine the signs of immediately to the left and right of zero, sketch a phase line, classify the equilibrium, and calculate .      Sign to left  Sign to right  Phase line  Classification                                                 Conjecture   Compare your classifications with the corresponding values of .  Formulate a conjecture describing what the sign of tells us about the classification of an equilibrium solution .     Justify   Suppose and .  Use the definition of the derivative, to explain why must be negative immediately to the left of and positive immediately to its right.  How would the argument change if ?     Recognize a Limitation   Explain why is not sufficient to classify an equilibrium solution.  Use the examples from your table to support your explanation.           Predicting the Behavior of Solutions   Consider the autonomous differential equation   We will use the mathematical representations developed in the preceding investigations to predict the behavior of its solutions.    Identify   Determine all equilibrium solutions. Explain why there cannot be any additional equilibrium solutions.     Represent   Determine the sign of the rate function on each interval between consecutive equilibrium values and on the two exterior intervals.      Interval  Test value  Sign of                        Use your sign analysis to complete the phase line.           ${k}     y              Verify   Classify each equilibrium solution using your phase line.  Independently verify your classifications using the derivative test. Compare the two methods.     Predict   Suppose and are solutions satisfying   Describe how each solution changes as time increases. Predict whether they approach the same equilibrium solution.  Can two solutions approach the same equilibrium while having derivatives of opposite signs? Explain.           Equilibrium Boundaries and Basins of Attraction   Continue investigating the differential equation   The coordinate plane below contains seven marked initial values.                         Represent   Sketch qualitatively reasonable solution curves through each marked initial value. Use the phase line from the preceding investigation to guide your sketches.  If a solution leaves the displayed coordinate plane, do not assume that it necessarily exists for all future time.     Justify   Suppose a solution satisfies and reaches at some finite time .  What two solutions would then satisfy the initial condition ?  Explain why this contradicts the uniqueness of solutions for this differential equation.     Generalize   Explain why a solution beginning between two equilibrium values must remain between them, provided the uniqueness conditions are satisfied.     Interpret   The basin of attraction of an equilibrium is the collection of initial values for which solutions approach that equilibrium as time increases without bound.  Determine the basin of attraction of . Explain why the endpoints of this interval are excluded.           What a Phase Line Cannot Tell Us   Consider the following two initial value problems:    Problem A       Problem B         Predict   Construct a phase line for each differential equation.  Compare the equilibrium solutions, their classifications, and the predicted behavior of the solutions satisfying the given initial conditions.     Investigate   Divide your group into two subgroups. Each subgroup should solve one of the initial value problems using separation of variables.  Determine the maximal interval containing on which each solution is defined.     Compare   Compare the behavior of the two solutions as time increases.  For which solution does the quantity grow without bound as ?  For which solution does the quantity become unbounded in finite time? Determine that time.     Reconcile   The two differential equations have identical phase lines, but their solutions exhibit different forward behaviors.  Explain why these observations are not contradictory.  What additional information about a rate function might be important when investigating the existence of solutions over time?           Developing a Collective Understanding   Throughout these investigations, we have developed several mathematical tools for analyzing autonomous differential equations.  Your group should now synthesize these ideas into a coherent description of how a rate function determines the qualitative behavior of its solutions.    Develop a Strategy   Suppose you are given an autonomous differential equation where is continuously differentiable.  Develop a strategy for determining its equilibrium solutions, constructing a phase line, and classifying isolated equilibrium solutions.  Explain the mathematical reasoning supporting each step rather than simply listing computational procedures.     Connect Representations   Explain how each of the following mathematical representations communicates information about the same differential equation:    The formula for .  The graph of .  The slope field.  The phase line.  The graphs of individual solutions.    What information is most readily available from each representation?     Identify Limitations   Identify two questions about the behavior of solutions that cannot generally be answered using a phase line alone.  Explain what additional mathematical information would help answer those questions.     Synthesize   Return to the central question of this worksheet:   How does the relationship between a quantity and its rate of change determine its long-term behavior?   Develop a shared response that incorporates equilibrium solutions, stability, initial values, and the limitations of qualitative analysis.           Extension: Changing the Differential Equation   Until now, we have investigated the behavior of solutions to individual differential equations.  We will now investigate how the qualitative behavior of solutions changes when the differential equation itself changes.  Consider the family of autonomous differential equations where is a real parameter.    Predict   Determine the equilibrium values in terms of .  Does every value of produce the same number of equilibrium solutions? Explain.     Investigate   Distribute the following parameter values among your group members:   For each parameter value, determine the equilibrium solutions, complete the corresponding phase line, and classify each equilibrium.           \\mu=${j}      ${k}                 Compare   Compare the five completed phase lines.  Describe how the number and classification of equilibrium solutions change as increases.     Explain   Use the derivative test to explain why the classification of the equilibrium solution changes as passes through zero.  Why must the case be investigated separately?           Extension: Constructing a Bifurcation Diagram   Continue investigating the family   A bifurcation occurs when a change in a parameter produces a qualitative change in the behavior of solutions.  A bifurcation diagram represents equilibrium values and their classifications as functions of a parameter.    Generalize   Use the preceding investigation to describe the equilibrium solutions for each of the cases   Determine the classification of each equilibrium in each case.     Represent   On the coordinate plane below, plot the equilibrium values as functions of .  Use solid curves to represent sinks and dashed curves to represent sources. Classify the equilibrium at separately.                     Interpret   Identify the parameter value at which a bifurcation occurs.  Describe the qualitative changes represented by the bifurcation diagram.     Extend   Suppose the differential equation is replaced by   Without repeating all of your calculations, predict how the bifurcation diagram changes. Justify your prediction.           Extension: Reverse-Engineering Phase Lines   In the preceding investigations, we began with a differential equation and constructed a phase line.  We will now reverse this process.           0     A       0     B       0     C       -1    1      D       -1    1      E       -2    0    2       F                  Construct   Distribute the six phase lines among your group members.  For each assigned phase line, construct an autonomous differential equation whose solutions exhibit the indicated qualitative behavior.  Begin by considering the zeros of the rate function. Then determine how the rate function must change sign, or fail to change sign, at each zero.     Exchange and Review   Exchange your proposed differential equations with another member of your group.  Independently construct a phase line for each proposed equation and verify that it agrees with the assigned phase line.     Investigate   Select one of your proposed differential equations and construct a different differential equation with exactly the same phase line.  Explain why the two equations have identical phase lines. Must their nonconstant solutions also be identical?     Generalize   Suppose is an autonomous differential equation and for every real number .  Compare the phase lines for   Explain why multiplying a rate function by a strictly positive function preserves its qualitative phase-line structure.           Extension: Evaluating Mathematical Claims   In mathematics, examples can help us develop conjectures, but examples alone are generally insufficient to establish that a claim is true.  For each claim below, determine whether it is always true. If it is true, construct a mathematical argument supporting it. If it is false, provide a counterexample.  Throughout this investigation, assume that is continuously differentiable and that the differential equation is .    Claim A   If , then is an equilibrium solution.     Claim B   If is an equilibrium solution and , then the equilibrium is a node.     Claim C   If a solution exists for all and satisfies where is finite, then .     Claim D   Every solution that is increasing throughout its maximal forward interval of existence satisfies      Claim E   If two autonomous differential equations have identical phase lines, then their solutions satisfying the same initial condition have identical maximal intervals of existence.     Reflect   Select one false claim and revise it to produce a true mathematical statement.  Explain why your modifications are necessary.      "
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
  "body": " Recognizing Autonomous Differential Equations   Consider the following six differential equations and their associated slope fields.    A:   B:   C:     D:   E:   F:         f1(t,y)=t+y  f2(t,y)=y^2-4  f3(t,y)=3  f4(t,y)=t*y  f5(t,y)=y-2  f6(t,y)=t-2       Field 1       Field 2       Field 3       Field 4       Field 5       Field 6                Recognize   Identify the autonomous differential equations and match them with their corresponding slope fields.  What graphical characteristic is shared by all of these slope fields? Explain why this characteristic follows from the algebraic structure of an autonomous differential equation.     Generalize   Suppose is a solution to . Let be a constant and define   Use the chain rule to establish that also satisfies the differential equation wherever it is defined.  Interpret this result graphically.    "
},
{
  "id": "FO5-investigation-2",
  "level": "2",
  "url": "worksheet-FO5.html#FO5-investigation-2",
  "type": "Worksheet Exercise",
  "number": "2.5.2",
  "title": "From Slope Fields to Phase Lines.",
  "body": " From Slope Fields to Phase Lines   Consider the autonomous differential equation        f(t,y)=y*(4-y)                             ${k}     y              Observe   Identify the equilibrium solutions suggested by the slope field. Verify these solutions algebraically.  Explain why finding the zeros of the rate function determines all equilibrium solutions.     Investigate   Distribute the following initial conditions among your group members:   Sketch the corresponding solution curves directly on the slope field. Compare their increasing and decreasing behavior.     Represent   On the vertical number line, mark the equilibrium values and draw arrows indicating the direction in which solutions evolve.  Explain how the sign of determines the direction of each arrow.     Evaluate   A student claims that a phase line contains all of the information contained in the slope field of an autonomous differential equation.  Evaluate this claim. What information is preserved, and what information is lost?    "
},
{
  "id": "FO5-investigation-3",
  "level": "2",
  "url": "worksheet-FO5.html#FO5-investigation-3",
  "type": "Worksheet Exercise",
  "number": "2.5.3",
  "title": "Classifying Equilibrium Solutions.",
  "body": " Classifying Equilibrium Solutions   The following phase lines illustrate four possible patterns of behavior near an isolated equilibrium value .           c     A       c     B       c     C       c     D                Investigate   For each phase line, imagine a solution whose initial value is slightly greater than and another whose initial value is slightly less than .  Describe whether each solution moves toward or away from the equilibrium as time increases.     Classify   Use your observations to match each phase line with the appropriate classification:     A source repels nearby solutions on both sides.    A sink attracts nearby solutions on both sides.    A node , or semistable equilibrium, attracts nearby solutions on one side and repels nearby solutions on the other.        Connect   Return to the logistic differential equation .  Classify each equilibrium solution. Support your classifications using both the slope field and the phase line constructed in the preceding investigation.     Interpret   Suppose a quantity is initially at an equilibrium value, but a small disturbance changes its value.  Which classification suggests that the quantity will return toward its original value? Which suggests that the disturbance will grow?  Why does the direction of the disturbance matter for a node?    "
},
{
  "id": "FO5-investigation-4",
  "level": "2",
  "url": "worksheet-FO5.html#FO5-investigation-4",
  "type": "Worksheet Exercise",
  "number": "2.5.4",
  "title": "Developing the Derivative Test.",
  "body": " Developing the Derivative Test   Constructing a phase line requires us to determine the sign of the rate function on either side of an equilibrium value. We will investigate whether differentiation provides a more efficient way to classify equilibrium solutions.  Consider the following autonomous differential equations. Each has an equilibrium solution .    Investigate   Distribute the differential equations among your group members.  For each equation, determine the signs of immediately to the left and right of zero, sketch a phase line, classify the equilibrium, and calculate .      Sign to left  Sign to right  Phase line  Classification                                                 Conjecture   Compare your classifications with the corresponding values of .  Formulate a conjecture describing what the sign of tells us about the classification of an equilibrium solution .     Justify   Suppose and .  Use the definition of the derivative, to explain why must be negative immediately to the left of and positive immediately to its right.  How would the argument change if ?     Recognize a Limitation   Explain why is not sufficient to classify an equilibrium solution.  Use the examples from your table to support your explanation.    "
},
{
  "id": "FO5-investigation-5",
  "level": "2",
  "url": "worksheet-FO5.html#FO5-investigation-5",
  "type": "Worksheet Exercise",
  "number": "2.5.5",
  "title": "Predicting the Behavior of Solutions.",
  "body": " Predicting the Behavior of Solutions   Consider the autonomous differential equation   We will use the mathematical representations developed in the preceding investigations to predict the behavior of its solutions.    Identify   Determine all equilibrium solutions. Explain why there cannot be any additional equilibrium solutions.     Represent   Determine the sign of the rate function on each interval between consecutive equilibrium values and on the two exterior intervals.      Interval  Test value  Sign of                        Use your sign analysis to complete the phase line.           ${k}     y              Verify   Classify each equilibrium solution using your phase line.  Independently verify your classifications using the derivative test. Compare the two methods.     Predict   Suppose and are solutions satisfying   Describe how each solution changes as time increases. Predict whether they approach the same equilibrium solution.  Can two solutions approach the same equilibrium while having derivatives of opposite signs? Explain.    "
},
{
  "id": "FO5-investigation-6",
  "level": "2",
  "url": "worksheet-FO5.html#FO5-investigation-6",
  "type": "Worksheet Exercise",
  "number": "2.5.6",
  "title": "Equilibrium Boundaries and Basins of Attraction.",
  "body": " Equilibrium Boundaries and Basins of Attraction   Continue investigating the differential equation   The coordinate plane below contains seven marked initial values.                         Represent   Sketch qualitatively reasonable solution curves through each marked initial value. Use the phase line from the preceding investigation to guide your sketches.  If a solution leaves the displayed coordinate plane, do not assume that it necessarily exists for all future time.     Justify   Suppose a solution satisfies and reaches at some finite time .  What two solutions would then satisfy the initial condition ?  Explain why this contradicts the uniqueness of solutions for this differential equation.     Generalize   Explain why a solution beginning between two equilibrium values must remain between them, provided the uniqueness conditions are satisfied.     Interpret   The basin of attraction of an equilibrium is the collection of initial values for which solutions approach that equilibrium as time increases without bound.  Determine the basin of attraction of . Explain why the endpoints of this interval are excluded.    "
},
{
  "id": "FO5-investigation-7",
  "level": "2",
  "url": "worksheet-FO5.html#FO5-investigation-7",
  "type": "Worksheet Exercise",
  "number": "2.5.7",
  "title": "What a Phase Line Cannot Tell Us.",
  "body": " What a Phase Line Cannot Tell Us   Consider the following two initial value problems:    Problem A       Problem B         Predict   Construct a phase line for each differential equation.  Compare the equilibrium solutions, their classifications, and the predicted behavior of the solutions satisfying the given initial conditions.     Investigate   Divide your group into two subgroups. Each subgroup should solve one of the initial value problems using separation of variables.  Determine the maximal interval containing on which each solution is defined.     Compare   Compare the behavior of the two solutions as time increases.  For which solution does the quantity grow without bound as ?  For which solution does the quantity become unbounded in finite time? Determine that time.     Reconcile   The two differential equations have identical phase lines, but their solutions exhibit different forward behaviors.  Explain why these observations are not contradictory.  What additional information about a rate function might be important when investigating the existence of solutions over time?    "
},
{
  "id": "FO5-investigation-8",
  "level": "2",
  "url": "worksheet-FO5.html#FO5-investigation-8",
  "type": "Worksheet Exercise",
  "number": "2.5.8",
  "title": "Developing a Collective Understanding.",
  "body": " Developing a Collective Understanding   Throughout these investigations, we have developed several mathematical tools for analyzing autonomous differential equations.  Your group should now synthesize these ideas into a coherent description of how a rate function determines the qualitative behavior of its solutions.    Develop a Strategy   Suppose you are given an autonomous differential equation where is continuously differentiable.  Develop a strategy for determining its equilibrium solutions, constructing a phase line, and classifying isolated equilibrium solutions.  Explain the mathematical reasoning supporting each step rather than simply listing computational procedures.     Connect Representations   Explain how each of the following mathematical representations communicates information about the same differential equation:    The formula for .  The graph of .  The slope field.  The phase line.  The graphs of individual solutions.    What information is most readily available from each representation?     Identify Limitations   Identify two questions about the behavior of solutions that cannot generally be answered using a phase line alone.  Explain what additional mathematical information would help answer those questions.     Synthesize   Return to the central question of this worksheet:   How does the relationship between a quantity and its rate of change determine its long-term behavior?   Develop a shared response that incorporates equilibrium solutions, stability, initial values, and the limitations of qualitative analysis.    "
},
{
  "id": "FO5-extension-1",
  "level": "2",
  "url": "worksheet-FO5.html#FO5-extension-1",
  "type": "Worksheet Exercise",
  "number": "2.5.9",
  "title": "Extension: Changing the Differential Equation.",
  "body": " Extension: Changing the Differential Equation   Until now, we have investigated the behavior of solutions to individual differential equations.  We will now investigate how the qualitative behavior of solutions changes when the differential equation itself changes.  Consider the family of autonomous differential equations where is a real parameter.    Predict   Determine the equilibrium values in terms of .  Does every value of produce the same number of equilibrium solutions? Explain.     Investigate   Distribute the following parameter values among your group members:   For each parameter value, determine the equilibrium solutions, complete the corresponding phase line, and classify each equilibrium.           \\mu=${j}      ${k}                 Compare   Compare the five completed phase lines.  Describe how the number and classification of equilibrium solutions change as increases.     Explain   Use the derivative test to explain why the classification of the equilibrium solution changes as passes through zero.  Why must the case be investigated separately?    "
},
{
  "id": "FO5-extension-2",
  "level": "2",
  "url": "worksheet-FO5.html#FO5-extension-2",
  "type": "Worksheet Exercise",
  "number": "2.5.10",
  "title": "Extension: Constructing a Bifurcation Diagram.",
  "body": " Extension: Constructing a Bifurcation Diagram   Continue investigating the family   A bifurcation occurs when a change in a parameter produces a qualitative change in the behavior of solutions.  A bifurcation diagram represents equilibrium values and their classifications as functions of a parameter.    Generalize   Use the preceding investigation to describe the equilibrium solutions for each of the cases   Determine the classification of each equilibrium in each case.     Represent   On the coordinate plane below, plot the equilibrium values as functions of .  Use solid curves to represent sinks and dashed curves to represent sources. Classify the equilibrium at separately.                     Interpret   Identify the parameter value at which a bifurcation occurs.  Describe the qualitative changes represented by the bifurcation diagram.     Extend   Suppose the differential equation is replaced by   Without repeating all of your calculations, predict how the bifurcation diagram changes. Justify your prediction.    "
},
{
  "id": "FO5-extension-3",
  "level": "2",
  "url": "worksheet-FO5.html#FO5-extension-3",
  "type": "Worksheet Exercise",
  "number": "2.5.11",
  "title": "Extension: Reverse-Engineering Phase Lines.",
  "body": " Extension: Reverse-Engineering Phase Lines   In the preceding investigations, we began with a differential equation and constructed a phase line.  We will now reverse this process.           0     A       0     B       0     C       -1    1      D       -1    1      E       -2    0    2       F                  Construct   Distribute the six phase lines among your group members.  For each assigned phase line, construct an autonomous differential equation whose solutions exhibit the indicated qualitative behavior.  Begin by considering the zeros of the rate function. Then determine how the rate function must change sign, or fail to change sign, at each zero.     Exchange and Review   Exchange your proposed differential equations with another member of your group.  Independently construct a phase line for each proposed equation and verify that it agrees with the assigned phase line.     Investigate   Select one of your proposed differential equations and construct a different differential equation with exactly the same phase line.  Explain why the two equations have identical phase lines. Must their nonconstant solutions also be identical?     Generalize   Suppose is an autonomous differential equation and for every real number .  Compare the phase lines for   Explain why multiplying a rate function by a strictly positive function preserves its qualitative phase-line structure.    "
},
{
  "id": "FO5-extension-4",
  "level": "2",
  "url": "worksheet-FO5.html#FO5-extension-4",
  "type": "Worksheet Exercise",
  "number": "2.5.12",
  "title": "Extension: Evaluating Mathematical Claims.",
  "body": " Extension: Evaluating Mathematical Claims   In mathematics, examples can help us develop conjectures, but examples alone are generally insufficient to establish that a claim is true.  For each claim below, determine whether it is always true. If it is true, construct a mathematical argument supporting it. If it is false, provide a counterexample.  Throughout this investigation, assume that is continuously differentiable and that the differential equation is .    Claim A   If , then is an equilibrium solution.     Claim B   If is an equilibrium solution and , then the equilibrium is a node.     Claim C   If a solution exists for all and satisfies where is finite, then .     Claim D   Every solution that is increasing throughout its maximal forward interval of existence satisfies      Claim E   If two autonomous differential equations have identical phase lines, then their solutions satisfying the same initial condition have identical maximal intervals of existence.     Reflect   Select one false claim and revise it to produce a true mathematical statement.  Explain why your modifications are necessary.    "
},
{
  "id": "worksheet-FO6",
  "level": "1",
  "url": "worksheet-FO6.html",
  "type": "Worksheet",
  "number": "2.6",
  "title": "FO6: Applications of First-Order Differential Equations",
  "body": " FO6: Applications of First-Order Differential Equations      I can solve applied problems resulting from first-order differential equations.     Throughout the preceding investigations, we have developed mathematical tools for constructing, solving, and analyzing differential equations.  We will now investigate how these tools can help us understand phenomena involving quantities that change over time.  Our central question is the following: How can we use differential equations to model and understand phenomena?   Throughout these investigations, distinguish between the assumptions used to construct a mathematical model and the mathematical conclusions that follow from those assumptions.  Your group should develop shared mathematical representations, compare solution techniques, and interpret mathematical results within the situations being modeled.        Modeling Changes in Temperature   A cup of water initially has a temperature of C and is placed in a room maintained at a temperature of C.  Assume that the rate of change of the water's temperature is proportional to the difference between its temperature and the temperature of its surroundings, with the change directed toward the surrounding temperature.  Let represent the temperature of the water, measured in degrees Celsius, after minutes.    Predict   Describe how you expect the temperature of the water to change over time.  When do you expect the temperature to change most rapidly? When do you expect it to change most slowly? Explain your reasoning.     Construct   Introduce a positive proportionality constant and construct an initial value problem representing the situation.  Explain why the sign of the rate function is consistent with the assumptions of the model.  Determine the units of .     Analyze   Determine the equilibrium solution and construct a phase line.  Use your phase line to describe what would happen if the water were initially colder than the room.  Explain how your mathematical analysis supports or contradicts your group's initial predictions.     Solve   Solve the initial value problem using an appropriate solution technique. Express your solution in terms of the unknown parameter .  Identify the part of your solution that describes the equilibrium temperature and the part that describes the deviation from equilibrium.           Interpreting the Temperature Model   After ten minutes, the temperature of the water is measured to be C.    Determine   Use the additional temperature measurement to determine the proportionality constant .  Explain the different roles played by the initial temperature and the additional temperature measurement.     Apply   Determine when the temperature of the water will reach C.  Explain why determining this time requires more information than identifying the equilibrium solution.     Represent   Sketch the temperature function on the coordinate plane below.  Include the equilibrium temperature, the measured temperatures, and the point corresponding to your prediction.          (0,90)    (10,55)                Evaluate   According to the mathematical model, will the water ever reach exactly the temperature of the room in a finite amount of time?  Explain how the precision of a thermometer might affect what we observe in an actual experiment.           Modeling Accumulation in a Mixing Tank   A tank initially contains liters of solution in which kilograms of salt are dissolved.  A saltwater solution containing kilograms of salt per liter enters the tank at a rate of liters per minute.  The solution in the tank is continuously and uniformly mixed and leaves the tank at a rate of liters per minute.                   Inflow: 4 L\/min   0.2 kg\/L       Outflow   4 L\/min     100 L   S(t) kg of salt  Uniformly mixed  Initially: 5 kg of salt             Let represent the amount of salt in the tank, measured in kilograms, after minutes.    Predict   Compare the initial concentration of salt in the tank with the concentration of the incoming solution.  Do you expect the amount of salt in the tank to increase or decrease initially? Explain.     Construct   Complete the following table.    Quantity  Expression  Units    Volume of solution      Incoming concentration      Outgoing concentration      Rate of salt entering      Rate of salt leaving      Use a balance of incoming and outgoing salt to construct an initial value problem for .     Interpret the Assumptions   Explain where the assumption of uniform mixing appears in your mathematical model.  Why would knowing only the total amount of salt be insufficient if the solution were not uniformly mixed?           Investigating the Mixing Model   Analyze   Determine the equilibrium solution and construct a phase line.  Interpret the equilibrium in terms of both the amount and concentration of salt in the tank.  At equilibrium, does salt stop entering and leaving the tank? Explain.     Solve   Divide your group into two smaller groups.  One group should solve the initial value problem using separation of variables, while the other should use the Laplace transform.  Compare the resulting solutions and reconcile any differences.  Determine the amount of salt in the tank after twenty-five minutes.     Represent   Use your phase line to sketch the solutions corresponding to initial amounts of , , and kilograms of salt.                          Connect   Compare the mathematical structure of the mixing model with that of the temperature model.  What features of their solutions can be explained by their shared mathematical structure?           Modeling Loan Repayment   For this investigation and the next, divide your group into two subgroups. One subgroup should investigate the financial model, while the other investigates the mechanical model.  A borrower takes out a loan of dollars at an annual interest rate of .  Assume that interest accumulates continuously and that the borrower makes payments continuously at a rate of dollars per year.  Let represent the outstanding loan balance, measured in dollars, after years.    Construct   Identify the rate at which interest increases the loan balance and the rate at which payments decrease the loan balance.  Construct an initial value problem representing the loan balance.  Verify that both terms in your rate function have the same units.     Analyze   Determine the equilibrium solution, construct a phase line, and classify the equilibrium.  Interpret the equilibrium balance in the context of the loan.  Predict whether the borrower will eventually repay the loan.     Solve   Solve the initial value problem using an appropriate technique.  Determine how long it will take the borrower to repay the loan.  Explain why the mathematical solution should not be used to describe the loan balance after that time.     Generalize   Suppose the initial loan balance is , the annual interest rate is , and the continuous payment rate is .  Determine a condition relating , , and that guarantees the loan will eventually be repaid.  Explain what happens when the payment rate is exactly equal to the initial rate of interest accumulation.           Modeling Motion with Resistance   A falling object has a mass of kilograms and is released from rest.  Assume that the acceleration due to gravity is constant, with meters per second squared.  Assume that the magnitude of the resistive force is proportional to the object's speed, with proportionality constant kilograms per second.  Let represent the velocity of the object after seconds, taking downward to be the positive direction.    Construct   Draw a diagram representing the gravitational and resistive forces acting on the object.  Use Newton's second law, to construct an initial value problem for the velocity.  Explain how your choice of positive direction determines the signs appearing in your equation.     Analyze   Determine the equilibrium velocity, construct a phase line, and classify the equilibrium.  Interpret the equilibrium velocity in terms of the forces acting on the object.  Does equilibrium velocity imply that the object is no longer moving? Explain.     Solve   Solve the initial value problem for the velocity.  Determine the time required for the object to reach ninety percent of its terminal velocity, assuming it remains in free fall.     Generalize   Suppose the mass is and the resistance coefficient is .  Determine the terminal velocity in terms of , , and .  Explain how increasing the mass or increasing the resistance coefficient affects the terminal velocity when the other quantities remain fixed.           Comparing Mathematical Structures   Reconvene with your entire group. Each subgroup should explain the construction, analysis, and interpretation of its mathematical model.  Although the four situations we have investigated involve different quantities and different physical processes, their differential equations have closely related mathematical structures.    Compare   Complete the following table using the mathematical models developed by your group.    Model  Rate function  Equilibrium  Classification    Temperature       Mixing       Loan repayment       Falling object          Recognize   Each of the four differential equations can be written in the form   Determine the values of and for each model.  Explain how the sign of determines the classification of the equilibrium solution when .     Generalize   Consider the initial value problem where .  Let denote the equilibrium value.  Show that the differential equation can be rewritten as   Solve the resulting initial value problem in terms of , , and .     Interpret   Explain how your general solution describes the evolution of the deviation from equilibrium.  Why do the temperature, mixing, and falling-object models approach their equilibrium values, while a nonconstant loan balance moves away from its equilibrium value?           Developing a Collective Understanding   Throughout the first-order module, we have developed several ways to reason about differential equations and their solutions.  Your group should now synthesize these mathematical ideas into a coherent description of the mathematical modeling process.    Connect Mathematical Ideas   Explain how each of the following mathematical activities contributed to today's investigations:     Identifying and verifying solutions to differential equations.    Solving differential equations using separation of variables.    Solving differential equations using the Laplace transform.    Analyzing solutions using graphical representations.    Determining and classifying equilibrium solutions.        Compare Forms of Analysis   Identify a question from today's investigations that could be answered without determining an explicit solution.  Identify another question for which determining an explicit solution was useful.  Explain why both qualitative and quantitative analysis are valuable when investigating a mathematical model.     Distinguish Models from Reality   Identify one modeling assumption from each of the four applications.  Select one of these assumptions and explain how violating it might change the corresponding differential equation or the interpretation of its solutions.     Represent the Modeling Process   Develop a graphical representation of the mathematical modeling process.  Your representation should communicate the relationships among phenomena, assumptions, quantities, differential equations, mathematical analysis, predictions, and observations.  Explain where and why it might become necessary to revise a mathematical model.           Extension: Mixing with a Changing Volume   A tank with a capacity of liters initially contains liters of solution in which kilograms of salt are dissolved.  A solution containing kilograms of salt per liter enters the tank at a rate of liters per minute.  The uniformly mixed solution leaves the tank at a rate of liters per minute.  Let represent the volume of solution and let represent the amount of salt after minutes.    Construct   Construct and solve an initial value problem for .  Determine when the tank will become completely full.  Explain why the original assumptions cannot describe the situation beyond that time.     Model the Amount of Salt   Construct an initial value problem for using a balance of incoming and outgoing salt.  Determine whether the differential equation is autonomous, linear, and separable.  Explain how the changing volume affects the mathematical structure of the differential equation.     Change the Dependent Variable   Let represent the concentration of salt in the tank, so that   Differentiate this relationship and use your differential equations for and to establish that   Explain why this differential equation is separable even though the differential equation for is not.     Solve and Interpret   Determine the initial concentration and solve the initial value problem for .  Use the concentration function to determine the amount of salt in the tank when it becomes full.  Explain how changing the dependent variable made the mathematical problem more accessible.           Extension: Constructing Population Models   A population initially consists of individuals.  Two researchers propose different mathematical models for the population.  Researcher A assumes that the per capita growth rate is constant.  Researcher B assumes that the per capita growth rate decreases linearly with population size, becoming zero when the population reaches individuals.  Both researchers use per day as the intrinsic per capita growth rate.  Let represent the population after days.    Interpret   Explain the difference between the population growth rate and the per capita growth rate .  Determine the units of each quantity.     Construct   Distribute the two models among your group members.  Construct an initial value problem corresponding to each researcher's assumptions.  Explain the meaning of each factor appearing in the differential equations.     Compare   Determine the equilibrium solutions associated with each mathematical model and construct the corresponding phase lines.  Restrict your analysis to nonnegative population sizes.     Predict   Compare the rates of population growth predicted by the two models when the population is small and when it is close to .  Explain how the different modeling assumptions affect the predicted long-term behavior.           Extension: Evaluating Population Models   The initial value problems associated with the two population models have the solutions   Suppose that the researchers obtain the population measurements appearing in the following table.    Investigate   Distribute the computations among your group members and complete the following table.  Round the predicted populations to the nearest whole number.    Time (days)  Observed  Model A  Model B    0  100  100  100    5  225      10  460      15  680      20  860         Represent   Sketch both population functions and plot the observed populations on the shared coordinate plane.  Include any relevant equilibrium population in your representation.                      Evaluate   Which model appears to describe the observed population more accurately?  Support your conclusion by comparing the absolute differences between the observed and predicted populations.  Does agreement between predictions and observations establish that the assumptions underlying the model are correct? Explain.     Revise   Suppose additional observations indicate that the population eventually stabilizes near individuals.  Which assumption of Model B would you reconsider? How might you revise the model?           Extension: Constructing a Mathematical Model   Throughout these investigations, we began with descriptions of phenomena and constructed differential equations to represent them.  We will now reverse this process.  Consider the following initial value problems:   Model A     Model B      Analyze   Determine the equilibrium solution of each differential equation.  Construct the corresponding phase lines and describe the predicted behavior of the solutions satisfying the given initial conditions.     Construct   Construct two substantially different real-world situations that could be represented by Model A.  For each situation, identify the dependent and independent variables, their units, and the assumptions that lead to the differential equation.     Extend   Construct a real-world situation that could be represented by Model B.  Explain how the interpretation of the equilibrium differs from its interpretation in Model A.  Identify any restrictions on the time interval over which your model is meaningful.     Exchange and Review   Exchange your proposed situations with another group.  Independently construct the differential equations suggested by their descriptions.  Determine whether the assumptions, units, initial conditions, and interpretations are consistent with the intended mathematical models.      "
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
  "body": " Modeling Changes in Temperature   A cup of water initially has a temperature of C and is placed in a room maintained at a temperature of C.  Assume that the rate of change of the water's temperature is proportional to the difference between its temperature and the temperature of its surroundings, with the change directed toward the surrounding temperature.  Let represent the temperature of the water, measured in degrees Celsius, after minutes.    Predict   Describe how you expect the temperature of the water to change over time.  When do you expect the temperature to change most rapidly? When do you expect it to change most slowly? Explain your reasoning.     Construct   Introduce a positive proportionality constant and construct an initial value problem representing the situation.  Explain why the sign of the rate function is consistent with the assumptions of the model.  Determine the units of .     Analyze   Determine the equilibrium solution and construct a phase line.  Use your phase line to describe what would happen if the water were initially colder than the room.  Explain how your mathematical analysis supports or contradicts your group's initial predictions.     Solve   Solve the initial value problem using an appropriate solution technique. Express your solution in terms of the unknown parameter .  Identify the part of your solution that describes the equilibrium temperature and the part that describes the deviation from equilibrium.    "
},
{
  "id": "FO6-investigation-1-continued",
  "level": "2",
  "url": "worksheet-FO6.html#FO6-investigation-1-continued",
  "type": "Worksheet Exercise",
  "number": "2.6.2",
  "title": "Interpreting the Temperature Model.",
  "body": " Interpreting the Temperature Model   After ten minutes, the temperature of the water is measured to be C.    Determine   Use the additional temperature measurement to determine the proportionality constant .  Explain the different roles played by the initial temperature and the additional temperature measurement.     Apply   Determine when the temperature of the water will reach C.  Explain why determining this time requires more information than identifying the equilibrium solution.     Represent   Sketch the temperature function on the coordinate plane below.  Include the equilibrium temperature, the measured temperatures, and the point corresponding to your prediction.          (0,90)    (10,55)                Evaluate   According to the mathematical model, will the water ever reach exactly the temperature of the room in a finite amount of time?  Explain how the precision of a thermometer might affect what we observe in an actual experiment.    "
},
{
  "id": "FO6-investigation-2",
  "level": "2",
  "url": "worksheet-FO6.html#FO6-investigation-2",
  "type": "Worksheet Exercise",
  "number": "2.6.3",
  "title": "Modeling Accumulation in a Mixing Tank.",
  "body": " Modeling Accumulation in a Mixing Tank   A tank initially contains liters of solution in which kilograms of salt are dissolved.  A saltwater solution containing kilograms of salt per liter enters the tank at a rate of liters per minute.  The solution in the tank is continuously and uniformly mixed and leaves the tank at a rate of liters per minute.                   Inflow: 4 L\/min   0.2 kg\/L       Outflow   4 L\/min     100 L   S(t) kg of salt  Uniformly mixed  Initially: 5 kg of salt             Let represent the amount of salt in the tank, measured in kilograms, after minutes.    Predict   Compare the initial concentration of salt in the tank with the concentration of the incoming solution.  Do you expect the amount of salt in the tank to increase or decrease initially? Explain.     Construct   Complete the following table.    Quantity  Expression  Units    Volume of solution      Incoming concentration      Outgoing concentration      Rate of salt entering      Rate of salt leaving      Use a balance of incoming and outgoing salt to construct an initial value problem for .     Interpret the Assumptions   Explain where the assumption of uniform mixing appears in your mathematical model.  Why would knowing only the total amount of salt be insufficient if the solution were not uniformly mixed?    "
},
{
  "id": "FO6-investigation-2-continued",
  "level": "2",
  "url": "worksheet-FO6.html#FO6-investigation-2-continued",
  "type": "Worksheet Exercise",
  "number": "2.6.4",
  "title": "Investigating the Mixing Model.",
  "body": " Investigating the Mixing Model   Analyze   Determine the equilibrium solution and construct a phase line.  Interpret the equilibrium in terms of both the amount and concentration of salt in the tank.  At equilibrium, does salt stop entering and leaving the tank? Explain.     Solve   Divide your group into two smaller groups.  One group should solve the initial value problem using separation of variables, while the other should use the Laplace transform.  Compare the resulting solutions and reconcile any differences.  Determine the amount of salt in the tank after twenty-five minutes.     Represent   Use your phase line to sketch the solutions corresponding to initial amounts of , , and kilograms of salt.                          Connect   Compare the mathematical structure of the mixing model with that of the temperature model.  What features of their solutions can be explained by their shared mathematical structure?    "
},
{
  "id": "FO6-investigation-4",
  "level": "2",
  "url": "worksheet-FO6.html#FO6-investigation-4",
  "type": "Worksheet Exercise",
  "number": "2.6.5",
  "title": "Modeling Loan Repayment.",
  "body": " Modeling Loan Repayment   For this investigation and the next, divide your group into two subgroups. One subgroup should investigate the financial model, while the other investigates the mechanical model.  A borrower takes out a loan of dollars at an annual interest rate of .  Assume that interest accumulates continuously and that the borrower makes payments continuously at a rate of dollars per year.  Let represent the outstanding loan balance, measured in dollars, after years.    Construct   Identify the rate at which interest increases the loan balance and the rate at which payments decrease the loan balance.  Construct an initial value problem representing the loan balance.  Verify that both terms in your rate function have the same units.     Analyze   Determine the equilibrium solution, construct a phase line, and classify the equilibrium.  Interpret the equilibrium balance in the context of the loan.  Predict whether the borrower will eventually repay the loan.     Solve   Solve the initial value problem using an appropriate technique.  Determine how long it will take the borrower to repay the loan.  Explain why the mathematical solution should not be used to describe the loan balance after that time.     Generalize   Suppose the initial loan balance is , the annual interest rate is , and the continuous payment rate is .  Determine a condition relating , , and that guarantees the loan will eventually be repaid.  Explain what happens when the payment rate is exactly equal to the initial rate of interest accumulation.    "
},
{
  "id": "FO6-investigation-5",
  "level": "2",
  "url": "worksheet-FO6.html#FO6-investigation-5",
  "type": "Worksheet Exercise",
  "number": "2.6.6",
  "title": "Modeling Motion with Resistance.",
  "body": " Modeling Motion with Resistance   A falling object has a mass of kilograms and is released from rest.  Assume that the acceleration due to gravity is constant, with meters per second squared.  Assume that the magnitude of the resistive force is proportional to the object's speed, with proportionality constant kilograms per second.  Let represent the velocity of the object after seconds, taking downward to be the positive direction.    Construct   Draw a diagram representing the gravitational and resistive forces acting on the object.  Use Newton's second law, to construct an initial value problem for the velocity.  Explain how your choice of positive direction determines the signs appearing in your equation.     Analyze   Determine the equilibrium velocity, construct a phase line, and classify the equilibrium.  Interpret the equilibrium velocity in terms of the forces acting on the object.  Does equilibrium velocity imply that the object is no longer moving? Explain.     Solve   Solve the initial value problem for the velocity.  Determine the time required for the object to reach ninety percent of its terminal velocity, assuming it remains in free fall.     Generalize   Suppose the mass is and the resistance coefficient is .  Determine the terminal velocity in terms of , , and .  Explain how increasing the mass or increasing the resistance coefficient affects the terminal velocity when the other quantities remain fixed.    "
},
{
  "id": "FO6-investigation-6",
  "level": "2",
  "url": "worksheet-FO6.html#FO6-investigation-6",
  "type": "Worksheet Exercise",
  "number": "2.6.7",
  "title": "Comparing Mathematical Structures.",
  "body": " Comparing Mathematical Structures   Reconvene with your entire group. Each subgroup should explain the construction, analysis, and interpretation of its mathematical model.  Although the four situations we have investigated involve different quantities and different physical processes, their differential equations have closely related mathematical structures.    Compare   Complete the following table using the mathematical models developed by your group.    Model  Rate function  Equilibrium  Classification    Temperature       Mixing       Loan repayment       Falling object          Recognize   Each of the four differential equations can be written in the form   Determine the values of and for each model.  Explain how the sign of determines the classification of the equilibrium solution when .     Generalize   Consider the initial value problem where .  Let denote the equilibrium value.  Show that the differential equation can be rewritten as   Solve the resulting initial value problem in terms of , , and .     Interpret   Explain how your general solution describes the evolution of the deviation from equilibrium.  Why do the temperature, mixing, and falling-object models approach their equilibrium values, while a nonconstant loan balance moves away from its equilibrium value?    "
},
{
  "id": "FO6-synthesis",
  "level": "2",
  "url": "worksheet-FO6.html#FO6-synthesis",
  "type": "Worksheet Exercise",
  "number": "2.6.8",
  "title": "Developing a Collective Understanding.",
  "body": " Developing a Collective Understanding   Throughout the first-order module, we have developed several ways to reason about differential equations and their solutions.  Your group should now synthesize these mathematical ideas into a coherent description of the mathematical modeling process.    Connect Mathematical Ideas   Explain how each of the following mathematical activities contributed to today's investigations:     Identifying and verifying solutions to differential equations.    Solving differential equations using separation of variables.    Solving differential equations using the Laplace transform.    Analyzing solutions using graphical representations.    Determining and classifying equilibrium solutions.        Compare Forms of Analysis   Identify a question from today's investigations that could be answered without determining an explicit solution.  Identify another question for which determining an explicit solution was useful.  Explain why both qualitative and quantitative analysis are valuable when investigating a mathematical model.     Distinguish Models from Reality   Identify one modeling assumption from each of the four applications.  Select one of these assumptions and explain how violating it might change the corresponding differential equation or the interpretation of its solutions.     Represent the Modeling Process   Develop a graphical representation of the mathematical modeling process.  Your representation should communicate the relationships among phenomena, assumptions, quantities, differential equations, mathematical analysis, predictions, and observations.  Explain where and why it might become necessary to revise a mathematical model.    "
},
{
  "id": "FO6-extension-1",
  "level": "2",
  "url": "worksheet-FO6.html#FO6-extension-1",
  "type": "Worksheet Exercise",
  "number": "2.6.9",
  "title": "Extension: Mixing with a Changing Volume.",
  "body": " Extension: Mixing with a Changing Volume   A tank with a capacity of liters initially contains liters of solution in which kilograms of salt are dissolved.  A solution containing kilograms of salt per liter enters the tank at a rate of liters per minute.  The uniformly mixed solution leaves the tank at a rate of liters per minute.  Let represent the volume of solution and let represent the amount of salt after minutes.    Construct   Construct and solve an initial value problem for .  Determine when the tank will become completely full.  Explain why the original assumptions cannot describe the situation beyond that time.     Model the Amount of Salt   Construct an initial value problem for using a balance of incoming and outgoing salt.  Determine whether the differential equation is autonomous, linear, and separable.  Explain how the changing volume affects the mathematical structure of the differential equation.     Change the Dependent Variable   Let represent the concentration of salt in the tank, so that   Differentiate this relationship and use your differential equations for and to establish that   Explain why this differential equation is separable even though the differential equation for is not.     Solve and Interpret   Determine the initial concentration and solve the initial value problem for .  Use the concentration function to determine the amount of salt in the tank when it becomes full.  Explain how changing the dependent variable made the mathematical problem more accessible.    "
},
{
  "id": "FO6-investigation-3",
  "level": "2",
  "url": "worksheet-FO6.html#FO6-investigation-3",
  "type": "Worksheet Exercise",
  "number": "2.6.10",
  "title": "Extension: Constructing Population Models.",
  "body": " Extension: Constructing Population Models   A population initially consists of individuals.  Two researchers propose different mathematical models for the population.  Researcher A assumes that the per capita growth rate is constant.  Researcher B assumes that the per capita growth rate decreases linearly with population size, becoming zero when the population reaches individuals.  Both researchers use per day as the intrinsic per capita growth rate.  Let represent the population after days.    Interpret   Explain the difference between the population growth rate and the per capita growth rate .  Determine the units of each quantity.     Construct   Distribute the two models among your group members.  Construct an initial value problem corresponding to each researcher's assumptions.  Explain the meaning of each factor appearing in the differential equations.     Compare   Determine the equilibrium solutions associated with each mathematical model and construct the corresponding phase lines.  Restrict your analysis to nonnegative population sizes.     Predict   Compare the rates of population growth predicted by the two models when the population is small and when it is close to .  Explain how the different modeling assumptions affect the predicted long-term behavior.    "
},
{
  "id": "FO6-investigation-3-continued",
  "level": "2",
  "url": "worksheet-FO6.html#FO6-investigation-3-continued",
  "type": "Worksheet Exercise",
  "number": "2.6.11",
  "title": "Extension: Evaluating Population Models.",
  "body": " Extension: Evaluating Population Models   The initial value problems associated with the two population models have the solutions   Suppose that the researchers obtain the population measurements appearing in the following table.    Investigate   Distribute the computations among your group members and complete the following table.  Round the predicted populations to the nearest whole number.    Time (days)  Observed  Model A  Model B    0  100  100  100    5  225      10  460      15  680      20  860         Represent   Sketch both population functions and plot the observed populations on the shared coordinate plane.  Include any relevant equilibrium population in your representation.                      Evaluate   Which model appears to describe the observed population more accurately?  Support your conclusion by comparing the absolute differences between the observed and predicted populations.  Does agreement between predictions and observations establish that the assumptions underlying the model are correct? Explain.     Revise   Suppose additional observations indicate that the population eventually stabilizes near individuals.  Which assumption of Model B would you reconsider? How might you revise the model?    "
},
{
  "id": "FO6-extension-4",
  "level": "2",
  "url": "worksheet-FO6.html#FO6-extension-4",
  "type": "Worksheet Exercise",
  "number": "2.6.12",
  "title": "Extension: Constructing a Mathematical Model.",
  "body": " Extension: Constructing a Mathematical Model   Throughout these investigations, we began with descriptions of phenomena and constructed differential equations to represent them.  We will now reverse this process.  Consider the following initial value problems:   Model A     Model B      Analyze   Determine the equilibrium solution of each differential equation.  Construct the corresponding phase lines and describe the predicted behavior of the solutions satisfying the given initial conditions.     Construct   Construct two substantially different real-world situations that could be represented by Model A.  For each situation, identify the dependent and independent variables, their units, and the assumptions that lead to the differential equation.     Extend   Construct a real-world situation that could be represented by Model B.  Explain how the interpretation of the equilibrium differs from its interpretation in Model A.  Identify any restrictions on the time interval over which your model is meaningful.     Exchange and Review   Exchange your proposed situations with another group.  Independently construct the differential equations suggested by their descriptions.  Determine whether the assumptions, units, initial conditions, and interpretations are consistent with the intended mathematical models.    "
},
{
  "id": "so1",
  "level": "1",
  "url": "so1.html",
  "type": "Section",
  "number": "3.1",
  "title": "SO1: Linear Homogeneous Differential Equations",
  "body": " SO1: Linear Homogeneous Differential Equations     I can solve linear, homogeneous differential equations of any order.      Throughout the first-order module, we investigated relationships between quantities and their rates of change. We developed techniques for determining solutions to differential equations and for analyzing their behavior.  However, many phenomena involve relationships among quantities and several of their derivatives. For example, the motion of an object may depend simultaneously on its position, velocity, and acceleration.  Such relationships naturally give rise to differential equations involving derivatives of order greater than one.  Throughout this module, we will investigate how the mathematical structure of a differential equation determines the structure and behavior of its solutions, both in isolation and in response to external influences.  We begin with linear homogeneous differential equations having constant coefficients. Our central question is the following: How does the structure of a linear homogeneous differential equation determine the structure of its solution space?        Linear Differential Operators  Recall that a differential equation is linear when the dependent variable and its derivatives appear linearly (see ).  A linear differential equation of order with constant coefficients can be written in the form where are constants and .  Rather than immediately seeking a technique for solving this equation, we first investigate the mathematical structure of its left-hand side.   Linear Differential Operator   A constant-coefficient linear differential operator of order is an operator of the form where the coefficients are constants and .  The operator takes a sufficiently differentiable function as its input and produces another function as its output.    The operator notation allows us to represent a linear differential equation more compactly as   When , the equation is homogeneous . Thus, a linear homogeneous differential equation has the form     Consider the differential operator   Determine , , and .  Which of these functions satisfy the homogeneous differential equation ?    Applying the operator to each function, we obtain   Therefore, and are solutions to the homogeneous equation, whereas is not.    Notice that the operator does not necessarily produce zero. Our goal when solving a homogeneous differential equation is to identify all functions that the operator sends to zero.   Linearity of Differential Operators   Let be a linear differential operator, let and be sufficiently differentiable functions, and let be constants. Then     Differentiation distributes over sums and commutes with multiplication by constants. In particular,   Consequently,     This property will be fundamental throughout the remainder of the course. It allows us to construct complicated solutions from simpler mathematical objects.       Superposition and Solution Spaces  Suppose that and are solutions to the same linear homogeneous differential equation.  Then   By the linearity of the differential operator,   Thus, every linear combination of the two functions is also a solution.   Principle of Superposition   If are solutions to a linear homogeneous differential equation , then is also a solution for every choice of constants .     We previously encountered the principle of superposition in . The hypotheses of linearity and homogeneity are essential to the statement given here.  Arbitrary linear combinations of solutions to a nonlinear or nonhomogeneous differential equation need not be solutions to that same equation.     Show that every function of the form satisfies     Let . Since both and satisfy the equation.  By the principle of superposition, every linear combination also satisfies the equation.     Constructing solutions through linear combinations of sine and cosine functions.    In the preceding interactive, changing the coefficients changes the resulting function, but it does not change the differential equation that the function satisfies.   Solution Space   The solution space of a linear homogeneous differential equation is the collection of all functions, defined on a common interval, satisfying the equation.  In operator notation, the solution space is the collection     The principle of superposition tells us that the solution space is closed under addition and multiplication by constants.  In particular,   The zero function belongs to the solution space.    The sum of two solutions belongs to the solution space.    A constant multiple of a solution belongs to the solution space.     These properties make the solution space an example of a mathematical structure known as a vector space.  We will investigate related algebraic structures more extensively when studying systems of differential equations.    Explain why the principle of superposition cannot be applied directly to the nonlinear differential equation     On the interval , the function satisfies the differential equation.  However, its constant multiple satisfies   Since , the function is not a solution.  The solution collection is therefore not closed under multiplication by constants.    Knowing that linear combinations of solutions are also solutions is useful, but it does not yet tell us how many solutions we need in order to describe the entire solution space.       Linear Independence and Initial Conditions  Consider the first-order differential equation   Its general solution is   A single initial condition, such as , determines the value of the constant and therefore determines a unique solution.  Now consider the second-order differential equation   We have already established that every function of the form satisfies the equation.  If we impose the initial condition , then   However, this condition places no restriction on . Every function of the form satisfies both the differential equation and the initial condition.  Differentiating the general solution gives   Therefore,   Specifying both the initial value and the initial derivative determines both constants.   The initial value and initial derivative independently determine a solution to .    Hold the initial value fixed and vary the initial derivative in the preceding interactive. Notice that the resulting curves pass through the same point but have different slopes at that point.  Unlike the first-order initial value problems considered in FO4 and FO5, specifying the position of a point on a solution curve is not sufficient to determine a unique solution to a second-order differential equation.   Existence and Uniqueness for Linear Equations   Consider the linear differential equation where the coefficients are constants, , and is continuous on an interval .  For any and any prescribed initial values there exists a unique solution on satisfying the differential equation and all of the initial conditions.    Thus, an th-order linear differential equation requires independent initial values to specify an arbitrary solution uniquely.  This suggests that the general solution of an th-order homogeneous differential equation should contain independent parameters.  However, simply introducing several constants into an expression does not guarantee that those constants describe independent mathematical possibilities.    Consider the family   Does this expression describe a family with two independent parameters?    Factoring the common exponential function gives   Since can be represented by a single constant, the family can be rewritten as   Although the original expression contains two constants, it describes only one independent degree of freedom.     Linear Independence of Functions   Functions defined on a common interval are linearly independent if the equation holds identically on that interval only when   If a nontrivial choice of constants makes the linear combination identically zero, the functions are linearly dependent .    Linear independence ensures that the functions contribute genuinely different possibilities to the solution space.    Determine whether the functions and are linearly independent on .    Suppose that for every .  Evaluating at gives   Evaluating at gives   Therefore, the functions are linearly independent.    When investigating two solutions to the same second-order linear homogeneous differential equation, we can also use their values and derivatives to determine linear independence.   Wronskian   The Wronskian of two differentiable functions and is the function      Wronskian and Linear Independence   If at some point in a common interval of definition, then and are linearly independent on that interval.  Furthermore, if the functions are solutions to the same second-order linear homogeneous differential equation with constant coefficients, then their Wronskian is either identically zero or nowhere zero on the interval.      Use the Wronskian to establish that and are linearly independent.    We have   Since , the functions are linearly independent.     The Wronskian can be interpreted as a determinant. We will return to determinants and their relationship to linear independence when investigating systems of differential equations.    Structure of the General Solution   The solution space of an th-order linear homogeneous differential equation with constant coefficients has dimension .  If are linearly independent solutions, then every solution can be expressed uniquely in the form      Fundamental Set of Solutions   A collection of linearly independent solutions to an th-order linear homogeneous differential equation is called a fundamental set of solutions .    Our task when solving a linear homogeneous differential equation is therefore not to determine every solution individually.  Instead, we seek a fundamental set of solutions from which every other solution can be constructed using linear combinations.       The Characteristic Equation  We now return to the problem of determining a fundamental set of solutions to a second-order linear homogeneous differential equation with constant coefficients.  Consider an equation of the form where are constants and .  The equation describes a linear relationship among a function and its first two derivatives. Consequently, it would be useful to identify functions whose derivatives retain the same mathematical structure.  Exponential functions have precisely this property. If then   Differentiation changes the exponential function only by a multiplicative factor. This is the same property that made exponential functions natural solutions to first-order equations of the form .  Substituting into the second-order differential equation gives   Since , the exponential function satisfies the differential equation precisely when    Characteristic Polynomial and Equation   Associated with the differential operator is the characteristic polynomial    The equation is called the characteristic equation .    The characteristic polynomial describes the action of the differential operator on exponential functions:   Therefore, finding exponential solutions to the homogeneous differential equation is equivalent to finding roots of the characteristic polynomial.   The characteristic equation connects differential equations with polynomial equations.      Differential equation   ay''+by'+cy=0     Exponential representation   y=e^{rx}     Action of the differential operator   L[e^{rx}]=P(r)e^{rx}     Characteristic equation   P(r)=ar^2+br+c=0     Characteristic roots  Determine the fundamental solutions                 This is a significant change in mathematical representation. A problem involving derivatives of an unknown function becomes a problem involving roots of a polynomial.    Determine the characteristic equation associated with   Use the characteristic equation to identify exponential solutions.    The characteristic equation is   The characteristic roots are and . Consequently, satisfy the differential equation.    For a second-order equation, the characteristic roots are given by the quadratic formula:   The discriminant determines the nature of the roots:   If , there are two distinct real roots.    If , there is one repeated real root.    If , there are two nonreal complex conjugate roots.     Each of these possibilities produces a different mathematical structure for the fundamental solutions.       Distinct Real Characteristic Roots  Suppose that the characteristic polynomial has two distinct real roots and .  Then the functions both satisfy the differential equation.  To establish that these functions form a fundamental set of solutions, we must establish their linear independence.  Their Wronskian is   Since , the Wronskian is nonzero. Thus, the functions are linearly independent.   Distinct Real Roots   If the characteristic equation of a second-order linear homogeneous differential equation has distinct real roots and , then its general solution is       Determine the general solution to     The characteristic equation is   The characteristic roots are and . Therefore, the general solution is       Solve the initial value problem     The characteristic equation is   Consequently, the general solution is   Differentiating gives   Applying the initial conditions produces the system   Solving the system gives and . Therefore, the solution is     The characteristic roots also provide qualitative information about the behavior of the solutions.  Each exponential contribution behaves differently according to the sign of :   If , the contribution approaches zero as .    If , the contribution is constant.    If , the magnitude of a nonzero contribution grows without bound as .      Investigating the contributions of exponential solutions associated with distinct characteristic roots.    In the preceding interactive, the two characteristic roots are and .  One exponential contribution decays, while the other grows. Investigate what happens when the coefficient of the growing exponential contribution is zero.  Notice that the presence of a positive characteristic root does not imply that every nonzero solution grows without bound. The initial conditions may eliminate the corresponding exponential contribution.    Describe the long-term behavior of the solutions to     The characteristic roots are and , so   If , the solution approaches zero as .  If , the growing exponential eventually dominates the decaying exponential.  Thus, the long-term behavior depends both on the characteristic roots and on the coefficients determined by the initial conditions.         Repeated Real Characteristic Roots  Suppose that the characteristic polynomial of a second-order differential equation has a repeated real root .  We know that satisfies the differential equation. However, we need two linearly independent solutions to describe the entire solution space.  Repeating the same exponential function does not produce a second independent solution, since   We must therefore investigate how to construct a second solution from the information contained in the repeated characteristic root.  Let and   Consider the function   Its derivatives are   Applying the differential operator gives   If is a repeated root of the characteristic polynomial, then   Consequently,   Thus, the repeated root produces not only the exponential solution , but also the solution .  Their Wronskian is   Since the Wronskian is nonzero, these functions are linearly independent.   Repeated Real Roots   If the characteristic equation of a second-order linear homogeneous differential equation has a repeated real root , then its general solution is   Equivalently,      The factor of is not an arbitrary modification of the original exponential solution.  It arises from the additional algebraic information contained in the repeated root, namely that both the characteristic polynomial and its derivative vanish at that root.     Determine the general solution to     The characteristic equation is   The characteristic root is with multiplicity two.  Therefore, the general solution is      Constructing solutions from the two independent functions associated with the repeated characteristic root .    Although both fundamental solutions contain the same exponential factor, their behavior is not identical.  For example, is decreasing for all , whereas initially increases on before decreasing on .  Both functions approach zero as , but the polynomial factor changes how the solution approaches zero.    Solve the initial value problem     The characteristic equation is   Therefore,   Differentiating gives   Applying the initial conditions gives   Thus, and the solution is     The same mathematical structure extends to roots of higher multiplicity. We will return to this idea when investigating higher-order differential equations.       Complex Characteristic Roots  A characteristic polynomial with real coefficients may have nonreal complex roots.  For a second-order differential equation, such roots occur as a complex conjugate pair where and .  The characteristic equation suggests the exponential solutions   However, in many applications, the dependent variable represents a real-valued quantity. We must therefore understand how complex exponential functions can be used to construct real-valued solutions.   Euler's Formula   For every real number ,     Euler's formula establishes a connection between exponential and trigonometric functions.  Applying Euler's formula to the complex exponential solutions gives   Let   Then   Since the complex exponential satisfies the homogeneous differential equation,   Because the coefficients of the differential operator are real, both and are real-valued functions.  The real and imaginary parts must therefore vanish separately:   Consequently, both and satisfy the original differential equation.  Their Wronskian is   Since , the functions are linearly independent and therefore form a fundamental set of solutions.   Complex Conjugate Roots   If the characteristic equation of a second-order linear homogeneous differential equation with real coefficients has roots where , then its general real-valued solution is       Determine the general solution to     The characteristic equation is   Applying the quadratic formula gives   Therefore, the general solution is     Complex characteristic roots provide two different kinds of qualitative information.  The real part determines the exponential factor, while the magnitude of the imaginary part determines the angular frequency of the oscillatory factor.  In particular,   If , the oscillations have a decaying exponential envelope.    If , the oscillations have constant amplitude.    If , the oscillations have a growing exponential envelope.     The period of the trigonometric factor is   Increasing increases the angular frequency and decreases this period.   The real and imaginary parts of complex characteristic roots determine the exponential envelope and angular frequency of oscillatory solutions.    In the preceding interactive, vary the real part of the characteristic roots while holding the imaginary part fixed.  Notice that the exponential envelope changes without changing the angular frequency of the trigonometric factor.  Then hold the real part fixed and vary the imaginary part. The oscillatory behavior changes without changing the exponential envelope.  These observations will become particularly important when investigating mechanical oscillations and electrical circuits.    Solve the initial value problem     The characteristic equation is   Its roots are   Consequently,   Differentiating gives   Applying the initial conditions gives   Thus, and the solution is   The solution oscillates with a decaying exponential envelope and approaches zero as .     When , the entire solution is not periodic, even though its trigonometric factor is periodic.  The exponential factor changes the magnitude of successive oscillations.        Amplitude and Phase  The solution associated with complex characteristic roots can also be expressed in a form that makes its oscillatory behavior more apparent.  Consider the trigonometric expression   Using the cosine difference identity,   Therefore, the two expressions agree when   Squaring and adding these relationships gives   Thus,   When , the angle is determined, up to integer multiples of , by    Amplitude-Phase Representation  A nonzero solution of the form can equivalently be expressed as where   The constant is the amplitude of the trigonometric factor, and is its phase angle.  The solution is bounded between the exponential envelopes      Express in amplitude-phase form.    The amplitude of the trigonometric factor is   The phase angle satisfies   Taking , we obtain   The exponential envelopes are     The amplitude-phase representation is particularly useful when interpreting oscillatory solutions in applied settings.       Higher-Order Linear Homogeneous Equations  The preceding investigations focused on second-order differential equations. However, the mathematical ideas extend naturally to equations of arbitrary order.  Consider the th-order linear homogeneous differential equation where and all coefficients are real constants.  Substituting gives   Consequently, the associated characteristic equation is   By the fundamental theorem of algebra, this polynomial has exactly complex roots when counted with multiplicity.  The multiplicities and types of these roots determine the structure of a fundamental set of solutions.   Distinct Real Roots  If the characteristic polynomial has distinct real roots , then the corresponding exponential functions form a fundamental set of solutions.    Determine the general solution to     The characteristic equation is   The characteristic roots are , , and .  Therefore,       Roots of Higher Multiplicity  We previously established the identities   These identities can be understood by treating as a parameter. Since differentiating the identity with respect to gives   Differentiating a second time gives   More generally, successive differentiation with respect to introduces additional powers of .  If is a root of multiplicity , then   Consequently, all satisfy the homogeneous differential equation.  These functions are linearly independent because a linear combination of them can vanish identically only when the corresponding polynomial vanishes identically.   Real Roots of Arbitrary Multiplicity   A real characteristic root of multiplicity contributes the independent solutions   The corresponding contribution to the general solution is       Determine the general solution to     The characteristic equation is   The root has multiplicity three.  Therefore, the general solution is       Determine the general solution to     The characteristic equation is   The roots and each have multiplicity two.  The root contributes and , while the root contributes and .  Consequently,       Complex Roots of Higher Multiplicity  The same multiplicity principle applies to complex characteristic roots.  Suppose that is a root of multiplicity .  Since the characteristic polynomial has real coefficients, its conjugate also has multiplicity .  Taking real and imaginary parts of the associated complex exponential solutions produces the real-valued functions for .   Complex Roots of Arbitrary Multiplicity   A complex conjugate pair , with each root having multiplicity , contributes linearly independent real-valued solutions.  The corresponding contribution to the general solution is       Determine the general solution to     The characteristic equation is   The roots and each have multiplicity two.  Consequently, a fundamental set of real-valued solutions is   The general solution is      Notice that repeated complex roots can produce oscillations whose magnitude changes even when the real part of the characteristic roots is zero.  The polynomial factors associated with repeated roots must therefore also be considered when analyzing long-term behavior.     Combining Characteristic Root Structures  A higher-order characteristic polynomial may contain several different types of roots.  The general solution is obtained by combining the contributions associated with each distinct real root and each complex conjugate pair.  Together, these contributions form a fundamental set of solutions containing exactly as many independent functions as the order of the differential equation.    Suppose that a fifth-order linear homogeneous differential equation has characteristic polynomial   Determine its general solution.    The characteristic roots are    with multiplicity two.     with multiplicity one.     , each with multiplicity one.     Their corresponding contributions are   Therefore, the general solution is   Notice that the general solution contains five independent constants, corresponding to the order of the differential equation.      Solve the initial value problem     The characteristic equation is   Therefore, the general solution is   Its first two derivatives are   Applying the initial conditions produces the system   Solving the system gives   Therefore, the solution is           Characteristic Roots and Solution Structure  We can now summarize the relationship between characteristic roots and the mathematical structure of the solutions.   The three possible characteristic root structures for a second-order linear homogeneous differential equation.      Characteristic equation   ar^2+br+c=0    \\Delta=b^2-4ac          \\Delta>0   Distinct real roots   r_1,\\ r_2    Fundamental solutions   e^{r_1x}    e^{r_2x}     \\Delta=0   Repeated real root   r,\\ r    Fundamental solutions   e^{rx}    xe^{rx}     \\Delta<0   Complex conjugate roots   \\alpha\\pm i\\beta    Fundamental solutions   e^{\\alpha x}\\cos(\\beta x)    e^{\\alpha x}\\sin(\\beta x)   Each case produces two linearly independent solutions.               For differential equations of arbitrary order, the following table summarizes the contributions associated with different types of characteristic roots.   Characteristic roots and their contributions to a fundamental set of solutions.    Root structure  Fundamental solutions  Number    Real root      1    Real root of multiplicity    ,      Complex pair    ,   2    Complex pair , each of multiplicity    , ,       The characteristic roots also provide qualitative information about the long-term behavior of solutions.   Characteristic Roots and Decay   Every solution to a linear homogeneous differential equation with real constant coefficients approaches zero as if and only if every characteristic root has a strictly negative real part.    This result follows from the fact that exponential decay eventually dominates polynomial growth.  In particular, for any nonnegative integer and any ,   Consequently, polynomial factors arising from repeated roots do not prevent decay when the associated exponential factor decays.  Characteristic roots with positive real parts produce contributions with growing exponential envelopes. Roots with zero real parts require additional consideration, particularly when they are repeated.    Without determining a particular solution, describe the possible long-term behavior of solutions associated with the characteristic polynomial     The characteristic roots are with multiplicity two and .  Every characteristic root has a negative real part.  Therefore, every solution approaches zero as .  Some solutions may exhibit oscillatory behavior, while others may consist entirely of nonoscillatory exponential and polynomial-exponential contributions.      Compare the possible long-term behavior of solutions associated with the characteristic polynomials     Both characteristic polynomials have roots , but the multiplicities differ.  The first polynomial produces solutions of the form   Every such solution is bounded.  The second polynomial produces solutions of the form   When at least one of the coefficients of the terms containing is nonzero, the solution has unbounded oscillatory behavior.  Thus, the locations of the roots alone do not always determine the complete qualitative structure. Their multiplicities also matter.         Synthesizing the Solution Process  We began this section by investigating how the mathematical structure of a linear homogeneous differential equation determines the structure of its solution space.  Our investigations established that   Linearity and homogeneity allow us to construct solutions through linear combinations.    The order of the differential equation determines the dimension of its solution space.    Linear independence ensures that fundamental solutions describe distinct degrees of freedom.    The characteristic equation transforms the problem of finding fundamental solutions into a problem involving polynomial roots.    The types and multiplicities of characteristic roots determine the mathematical form of the fundamental solutions.    Initial conditions determine the coefficients of the fundamental solutions.      Solving Linear Homogeneous Equations  To solve an th-order linear homogeneous differential equation with constant coefficients:     Identify the differential operator and construct its characteristic polynomial.    Determine the characteristic roots and their multiplicities.    Construct the independent solutions associated with each characteristic root.    Combine the fundamental solutions using the principle of superposition.    Check that the general solution contains independent constants.    If initial conditions are specified, use them to determine the constants.    Interpret the mathematical behavior of the resulting solutions.      This solution process is not simply a sequence of algebraic procedures. Each step follows from the mathematical structure of linear homogeneous differential equations.  The characteristic polynomial identifies the fundamental exponential, polynomial, and oscillatory contributions. The principle of superposition allows these contributions to be combined into the general solution.  The resulting solutions describe the behavior permitted by the differential operator in the absence of external forcing.  In SO2, we will investigate what happens when the differential equation instead has the form where is not identically zero.  We will discover that the homogeneous solution space remains fundamental to understanding the solutions, even when the system is influenced by an external forcing term.   "
},
{
  "id": "so1-2",
  "level": "2",
  "url": "so1.html#so1-2",
  "type": "Objectives",
  "number": "3.1",
  "title": "",
  "body": "   I can solve linear, homogeneous differential equations of any order.    "
},
{
  "id": "def-so1-differential-operator",
  "level": "2",
  "url": "so1.html#def-so1-differential-operator",
  "type": "Definition",
  "number": "3.1.1",
  "title": "Linear Differential Operator.",
  "body": " Linear Differential Operator   A constant-coefficient linear differential operator of order is an operator of the form where the coefficients are constants and .  The operator takes a sufficiently differentiable function as its input and produces another function as its output.   "
},
{
  "id": "sec-so1-differential-operators-7",
  "level": "2",
  "url": "so1.html#sec-so1-differential-operators-7",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "homogeneous "
},
{
  "id": "sec-so1-differential-operators-8",
  "level": "2",
  "url": "so1.html#sec-so1-differential-operators-8",
  "type": "Example",
  "number": "3.1.2",
  "title": "",
  "body": "  Consider the differential operator   Determine , , and .  Which of these functions satisfy the homogeneous differential equation ?    Applying the operator to each function, we obtain   Therefore, and are solutions to the homogeneous equation, whereas is not.   "
},
{
  "id": "thm-so1-linearity",
  "level": "2",
  "url": "so1.html#thm-so1-linearity",
  "type": "Theorem",
  "number": "3.1.3",
  "title": "Linearity of Differential Operators.",
  "body": " Linearity of Differential Operators   Let be a linear differential operator, let and be sufficiently differentiable functions, and let be constants. Then     Differentiation distributes over sums and commutes with multiplication by constants. In particular,   Consequently,    "
},
{
  "id": "thm-so1-superposition",
  "level": "2",
  "url": "so1.html#thm-so1-superposition",
  "type": "Theorem",
  "number": "3.1.4",
  "title": "Principle of Superposition.",
  "body": " Principle of Superposition   If are solutions to a linear homogeneous differential equation , then is also a solution for every choice of constants .   "
},
{
  "id": "sec-so1-solution-spaces-7",
  "level": "2",
  "url": "so1.html#sec-so1-solution-spaces-7",
  "type": "Remark",
  "number": "3.1.5",
  "title": "",
  "body": " We previously encountered the principle of superposition in . The hypotheses of linearity and homogeneity are essential to the statement given here.  Arbitrary linear combinations of solutions to a nonlinear or nonhomogeneous differential equation need not be solutions to that same equation.  "
},
{
  "id": "sec-so1-solution-spaces-8",
  "level": "2",
  "url": "so1.html#sec-so1-solution-spaces-8",
  "type": "Example",
  "number": "3.1.6",
  "title": "",
  "body": "  Show that every function of the form satisfies     Let . Since both and satisfy the equation.  By the principle of superposition, every linear combination also satisfies the equation.   "
},
{
  "id": "fig-so1-superposition",
  "level": "2",
  "url": "so1.html#fig-so1-superposition",
  "type": "Figure",
  "number": "3.1.7",
  "title": "",
  "body": " Constructing solutions through linear combinations of sine and cosine functions.   "
},
{
  "id": "def-so1-solution-space",
  "level": "2",
  "url": "so1.html#def-so1-solution-space",
  "type": "Definition",
  "number": "3.1.8",
  "title": "Solution Space.",
  "body": " Solution Space   The solution space of a linear homogeneous differential equation is the collection of all functions, defined on a common interval, satisfying the equation.  In operator notation, the solution space is the collection    "
},
{
  "id": "sec-so1-solution-spaces-16",
  "level": "2",
  "url": "so1.html#sec-so1-solution-spaces-16",
  "type": "Example",
  "number": "3.1.9",
  "title": "",
  "body": "  Explain why the principle of superposition cannot be applied directly to the nonlinear differential equation     On the interval , the function satisfies the differential equation.  However, its constant multiple satisfies   Since , the function is not a solution.  The solution collection is therefore not closed under multiplication by constants.   "
},
{
  "id": "fig-so1-initial-conditions",
  "level": "2",
  "url": "so1.html#fig-so1-initial-conditions",
  "type": "Figure",
  "number": "3.1.10",
  "title": "",
  "body": " The initial value and initial derivative independently determine a solution to .   "
},
{
  "id": "thm-so1-existence-uniqueness",
  "level": "2",
  "url": "so1.html#thm-so1-existence-uniqueness",
  "type": "Theorem",
  "number": "3.1.11",
  "title": "Existence and Uniqueness for Linear Equations.",
  "body": " Existence and Uniqueness for Linear Equations   Consider the linear differential equation where the coefficients are constants, , and is continuous on an interval .  For any and any prescribed initial values there exists a unique solution on satisfying the differential equation and all of the initial conditions.   "
},
{
  "id": "sec-so1-linear-independence-19",
  "level": "2",
  "url": "so1.html#sec-so1-linear-independence-19",
  "type": "Example",
  "number": "3.1.12",
  "title": "",
  "body": "  Consider the family   Does this expression describe a family with two independent parameters?    Factoring the common exponential function gives   Since can be represented by a single constant, the family can be rewritten as   Although the original expression contains two constants, it describes only one independent degree of freedom.   "
},
{
  "id": "def-so1-linear-independence",
  "level": "2",
  "url": "so1.html#def-so1-linear-independence",
  "type": "Definition",
  "number": "3.1.13",
  "title": "Linear Independence of Functions.",
  "body": " Linear Independence of Functions   Functions defined on a common interval are linearly independent if the equation holds identically on that interval only when   If a nontrivial choice of constants makes the linear combination identically zero, the functions are linearly dependent .   "
},
{
  "id": "sec-so1-linear-independence-22",
  "level": "2",
  "url": "so1.html#sec-so1-linear-independence-22",
  "type": "Example",
  "number": "3.1.14",
  "title": "",
  "body": "  Determine whether the functions and are linearly independent on .    Suppose that for every .  Evaluating at gives   Evaluating at gives   Therefore, the functions are linearly independent.   "
},
{
  "id": "def-so1-wronskian",
  "level": "2",
  "url": "so1.html#def-so1-wronskian",
  "type": "Definition",
  "number": "3.1.15",
  "title": "Wronskian.",
  "body": " Wronskian   The Wronskian of two differentiable functions and is the function    "
},
{
  "id": "thm-so1-wronskian",
  "level": "2",
  "url": "so1.html#thm-so1-wronskian",
  "type": "Theorem",
  "number": "3.1.16",
  "title": "Wronskian and Linear Independence.",
  "body": " Wronskian and Linear Independence   If at some point in a common interval of definition, then and are linearly independent on that interval.  Furthermore, if the functions are solutions to the same second-order linear homogeneous differential equation with constant coefficients, then their Wronskian is either identically zero or nowhere zero on the interval.   "
},
{
  "id": "sec-so1-linear-independence-26",
  "level": "2",
  "url": "so1.html#sec-so1-linear-independence-26",
  "type": "Example",
  "number": "3.1.17",
  "title": "",
  "body": "  Use the Wronskian to establish that and are linearly independent.    We have   Since , the functions are linearly independent.   "
},
{
  "id": "sec-so1-linear-independence-27",
  "level": "2",
  "url": "so1.html#sec-so1-linear-independence-27",
  "type": "Remark",
  "number": "3.1.18",
  "title": "",
  "body": " The Wronskian can be interpreted as a determinant. We will return to determinants and their relationship to linear independence when investigating systems of differential equations.  "
},
{
  "id": "thm-so1-general-solution",
  "level": "2",
  "url": "so1.html#thm-so1-general-solution",
  "type": "Theorem",
  "number": "3.1.19",
  "title": "Structure of the General Solution.",
  "body": " Structure of the General Solution   The solution space of an th-order linear homogeneous differential equation with constant coefficients has dimension .  If are linearly independent solutions, then every solution can be expressed uniquely in the form    "
},
{
  "id": "def-so1-fundamental-solutions",
  "level": "2",
  "url": "so1.html#def-so1-fundamental-solutions",
  "type": "Definition",
  "number": "3.1.20",
  "title": "Fundamental Set of Solutions.",
  "body": " Fundamental Set of Solutions   A collection of linearly independent solutions to an th-order linear homogeneous differential equation is called a fundamental set of solutions .   "
},
{
  "id": "def-so1-characteristic-polynomial",
  "level": "2",
  "url": "so1.html#def-so1-characteristic-polynomial",
  "type": "Definition",
  "number": "3.1.21",
  "title": "Characteristic Polynomial and Equation.",
  "body": " Characteristic Polynomial and Equation   Associated with the differential operator is the characteristic polynomial    The equation is called the characteristic equation .   "
},
{
  "id": "fig-so1-characteristic-process",
  "level": "2",
  "url": "so1.html#fig-so1-characteristic-process",
  "type": "Figure",
  "number": "3.1.22",
  "title": "",
  "body": " The characteristic equation connects differential equations with polynomial equations.      Differential equation   ay''+by'+cy=0     Exponential representation   y=e^{rx}     Action of the differential operator   L[e^{rx}]=P(r)e^{rx}     Characteristic equation   P(r)=ar^2+br+c=0     Characteristic roots  Determine the fundamental solutions                "
},
{
  "id": "sec-linear-homo-const-coeff-so-14",
  "level": "2",
  "url": "so1.html#sec-linear-homo-const-coeff-so-14",
  "type": "Example",
  "number": "3.1.23",
  "title": "",
  "body": "  Determine the characteristic equation associated with   Use the characteristic equation to identify exponential solutions.    The characteristic equation is   The characteristic roots are and . Consequently, satisfy the differential equation.   "
},
{
  "id": "thm-so1-distinct-real-roots",
  "level": "2",
  "url": "so1.html#thm-so1-distinct-real-roots",
  "type": "Theorem",
  "number": "3.1.24",
  "title": "Distinct Real Roots.",
  "body": " Distinct Real Roots   If the characteristic equation of a second-order linear homogeneous differential equation has distinct real roots and , then its general solution is    "
},
{
  "id": "sec-linear-homo-const-coeff-so-realroots-8",
  "level": "2",
  "url": "so1.html#sec-linear-homo-const-coeff-so-realroots-8",
  "type": "Example",
  "number": "3.1.25",
  "title": "",
  "body": "  Determine the general solution to     The characteristic equation is   The characteristic roots are and . Therefore, the general solution is    "
},
{
  "id": "sec-linear-homo-const-coeff-so-realroots-9",
  "level": "2",
  "url": "so1.html#sec-linear-homo-const-coeff-so-realroots-9",
  "type": "Example",
  "number": "3.1.26",
  "title": "",
  "body": "  Solve the initial value problem     The characteristic equation is   Consequently, the general solution is   Differentiating gives   Applying the initial conditions produces the system   Solving the system gives and . Therefore, the solution is    "
},
{
  "id": "fig-so1-distinct-roots",
  "level": "2",
  "url": "so1.html#fig-so1-distinct-roots",
  "type": "Figure",
  "number": "3.1.27",
  "title": "",
  "body": " Investigating the contributions of exponential solutions associated with distinct characteristic roots.   "
},
{
  "id": "sec-linear-homo-const-coeff-so-realroots-16",
  "level": "2",
  "url": "so1.html#sec-linear-homo-const-coeff-so-realroots-16",
  "type": "Example",
  "number": "3.1.28",
  "title": "",
  "body": "  Describe the long-term behavior of the solutions to     The characteristic roots are and , so   If , the solution approaches zero as .  If , the growing exponential eventually dominates the decaying exponential.  Thus, the long-term behavior depends both on the characteristic roots and on the coefficients determined by the initial conditions.   "
},
{
  "id": "thm-so1-repeated-real-roots",
  "level": "2",
  "url": "so1.html#thm-so1-repeated-real-roots",
  "type": "Theorem",
  "number": "3.1.29",
  "title": "Repeated Real Roots.",
  "body": " Repeated Real Roots   If the characteristic equation of a second-order linear homogeneous differential equation has a repeated real root , then its general solution is   Equivalently,    "
},
{
  "id": "sec-linear-homo-const-coeff-so-repeatedroots-16",
  "level": "2",
  "url": "so1.html#sec-linear-homo-const-coeff-so-repeatedroots-16",
  "type": "Remark",
  "number": "3.1.30",
  "title": "",
  "body": " The factor of is not an arbitrary modification of the original exponential solution.  It arises from the additional algebraic information contained in the repeated root, namely that both the characteristic polynomial and its derivative vanish at that root.  "
},
{
  "id": "sec-linear-homo-const-coeff-so-repeatedroots-17",
  "level": "2",
  "url": "so1.html#sec-linear-homo-const-coeff-so-repeatedroots-17",
  "type": "Example",
  "number": "3.1.31",
  "title": "",
  "body": "  Determine the general solution to     The characteristic equation is   The characteristic root is with multiplicity two.  Therefore, the general solution is    "
},
{
  "id": "fig-so1-repeated-roots",
  "level": "2",
  "url": "so1.html#fig-so1-repeated-roots",
  "type": "Figure",
  "number": "3.1.32",
  "title": "",
  "body": " Constructing solutions from the two independent functions associated with the repeated characteristic root .   "
},
{
  "id": "sec-linear-homo-const-coeff-so-repeatedroots-22",
  "level": "2",
  "url": "so1.html#sec-linear-homo-const-coeff-so-repeatedroots-22",
  "type": "Example",
  "number": "3.1.33",
  "title": "",
  "body": "  Solve the initial value problem     The characteristic equation is   Therefore,   Differentiating gives   Applying the initial conditions gives   Thus, and the solution is    "
},
{
  "id": "thm-eulers-formula",
  "level": "2",
  "url": "so1.html#thm-eulers-formula",
  "type": "Theorem",
  "number": "3.1.34",
  "title": "Euler’s Formula.",
  "body": " Euler's Formula   For every real number ,    "
},
{
  "id": "thm-so1-complex-roots",
  "level": "2",
  "url": "so1.html#thm-so1-complex-roots",
  "type": "Theorem",
  "number": "3.1.35",
  "title": "Complex Conjugate Roots.",
  "body": " Complex Conjugate Roots   If the characteristic equation of a second-order linear homogeneous differential equation with real coefficients has roots where , then its general real-valued solution is    "
},
{
  "id": "sec-linear-homo-const-coeff-so-complexroots-18",
  "level": "2",
  "url": "so1.html#sec-linear-homo-const-coeff-so-complexroots-18",
  "type": "Example",
  "number": "3.1.36",
  "title": "",
  "body": "  Determine the general solution to     The characteristic equation is   Applying the quadratic formula gives   Therefore, the general solution is    "
},
{
  "id": "fig-so1-complex-roots",
  "level": "2",
  "url": "so1.html#fig-so1-complex-roots",
  "type": "Figure",
  "number": "3.1.37",
  "title": "",
  "body": " The real and imaginary parts of complex characteristic roots determine the exponential envelope and angular frequency of oscillatory solutions.   "
},
{
  "id": "sec-linear-homo-const-coeff-so-complexroots-29",
  "level": "2",
  "url": "so1.html#sec-linear-homo-const-coeff-so-complexroots-29",
  "type": "Example",
  "number": "3.1.38",
  "title": "",
  "body": "  Solve the initial value problem     The characteristic equation is   Its roots are   Consequently,   Differentiating gives   Applying the initial conditions gives   Thus, and the solution is   The solution oscillates with a decaying exponential envelope and approaches zero as .   "
},
{
  "id": "sec-linear-homo-const-coeff-so-complexroots-30",
  "level": "2",
  "url": "so1.html#sec-linear-homo-const-coeff-so-complexroots-30",
  "type": "Remark",
  "number": "3.1.39",
  "title": "",
  "body": " When , the entire solution is not periodic, even though its trigonometric factor is periodic.  The exponential factor changes the magnitude of successive oscillations.  "
},
{
  "id": "sec-so1-amplitude-phase-10",
  "level": "2",
  "url": "so1.html#sec-so1-amplitude-phase-10",
  "type": "Example",
  "number": "3.1.40",
  "title": "",
  "body": "  Express in amplitude-phase form.    The amplitude of the trigonometric factor is   The phase angle satisfies   Taking , we obtain   The exponential envelopes are    "
},
{
  "id": "sec-so1-higher-distinct-roots-3",
  "level": "2",
  "url": "so1.html#sec-so1-higher-distinct-roots-3",
  "type": "Example",
  "number": "3.1.41",
  "title": "",
  "body": "  Determine the general solution to     The characteristic equation is   The characteristic roots are , , and .  Therefore,    "
},
{
  "id": "thm-so1-root-multiplicity",
  "level": "2",
  "url": "so1.html#thm-so1-root-multiplicity",
  "type": "Theorem",
  "number": "3.1.42",
  "title": "Real Roots of Arbitrary Multiplicity.",
  "body": " Real Roots of Arbitrary Multiplicity   A real characteristic root of multiplicity contributes the independent solutions   The corresponding contribution to the general solution is    "
},
{
  "id": "sec-so1-higher-repeated-roots-10",
  "level": "2",
  "url": "so1.html#sec-so1-higher-repeated-roots-10",
  "type": "Example",
  "number": "3.1.43",
  "title": "",
  "body": "  Determine the general solution to     The characteristic equation is   The root has multiplicity three.  Therefore, the general solution is    "
},
{
  "id": "sec-so1-higher-repeated-roots-11",
  "level": "2",
  "url": "so1.html#sec-so1-higher-repeated-roots-11",
  "type": "Example",
  "number": "3.1.44",
  "title": "",
  "body": "  Determine the general solution to     The characteristic equation is   The roots and each have multiplicity two.  The root contributes and , while the root contributes and .  Consequently,    "
},
{
  "id": "thm-so1-complex-multiplicity",
  "level": "2",
  "url": "so1.html#thm-so1-complex-multiplicity",
  "type": "Theorem",
  "number": "3.1.45",
  "title": "Complex Roots of Arbitrary Multiplicity.",
  "body": " Complex Roots of Arbitrary Multiplicity   A complex conjugate pair , with each root having multiplicity , contributes linearly independent real-valued solutions.  The corresponding contribution to the general solution is    "
},
{
  "id": "sec-so1-higher-complex-roots-7",
  "level": "2",
  "url": "so1.html#sec-so1-higher-complex-roots-7",
  "type": "Example",
  "number": "3.1.46",
  "title": "",
  "body": "  Determine the general solution to     The characteristic equation is   The roots and each have multiplicity two.  Consequently, a fundamental set of real-valued solutions is   The general solution is    "
},
{
  "id": "sec-so1-higher-complex-roots-8",
  "level": "2",
  "url": "so1.html#sec-so1-higher-complex-roots-8",
  "type": "Remark",
  "number": "3.1.47",
  "title": "",
  "body": " Notice that repeated complex roots can produce oscillations whose magnitude changes even when the real part of the characteristic roots is zero.  The polynomial factors associated with repeated roots must therefore also be considered when analyzing long-term behavior.  "
},
{
  "id": "sec-so1-higher-mixed-roots-5",
  "level": "2",
  "url": "so1.html#sec-so1-higher-mixed-roots-5",
  "type": "Example",
  "number": "3.1.48",
  "title": "",
  "body": "  Suppose that a fifth-order linear homogeneous differential equation has characteristic polynomial   Determine its general solution.    The characteristic roots are    with multiplicity two.     with multiplicity one.     , each with multiplicity one.     Their corresponding contributions are   Therefore, the general solution is   Notice that the general solution contains five independent constants, corresponding to the order of the differential equation.   "
},
{
  "id": "sec-so1-higher-mixed-roots-6",
  "level": "2",
  "url": "so1.html#sec-so1-higher-mixed-roots-6",
  "type": "Example",
  "number": "3.1.49",
  "title": "",
  "body": "  Solve the initial value problem     The characteristic equation is   Therefore, the general solution is   Its first two derivatives are   Applying the initial conditions produces the system   Solving the system gives   Therefore, the solution is    "
},
{
  "id": "fig-so1-root-classification",
  "level": "2",
  "url": "so1.html#fig-so1-root-classification",
  "type": "Figure",
  "number": "3.1.50",
  "title": "",
  "body": " The three possible characteristic root structures for a second-order linear homogeneous differential equation.      Characteristic equation   ar^2+br+c=0    \\Delta=b^2-4ac          \\Delta>0   Distinct real roots   r_1,\\ r_2    Fundamental solutions   e^{r_1x}    e^{r_2x}     \\Delta=0   Repeated real root   r,\\ r    Fundamental solutions   e^{rx}    xe^{rx}     \\Delta<0   Complex conjugate roots   \\alpha\\pm i\\beta    Fundamental solutions   e^{\\alpha x}\\cos(\\beta x)    e^{\\alpha x}\\sin(\\beta x)   Each case produces two linearly independent solutions.              "
},
{
  "id": "tab-so1-root-contributions",
  "level": "2",
  "url": "so1.html#tab-so1-root-contributions",
  "type": "Table",
  "number": "3.1.51",
  "title": "",
  "body": " Characteristic roots and their contributions to a fundamental set of solutions.    Root structure  Fundamental solutions  Number    Real root      1    Real root of multiplicity    ,      Complex pair    ,   2    Complex pair , each of multiplicity    , ,      "
},
{
  "id": "thm-so1-long-term-decay",
  "level": "2",
  "url": "so1.html#thm-so1-long-term-decay",
  "type": "Theorem",
  "number": "3.1.52",
  "title": "Characteristic Roots and Decay.",
  "body": " Characteristic Roots and Decay   Every solution to a linear homogeneous differential equation with real constant coefficients approaches zero as if and only if every characteristic root has a strictly negative real part.   "
},
{
  "id": "sec-so1-root-structure-synthesis-12",
  "level": "2",
  "url": "so1.html#sec-so1-root-structure-synthesis-12",
  "type": "Example",
  "number": "3.1.53",
  "title": "",
  "body": "  Without determining a particular solution, describe the possible long-term behavior of solutions associated with the characteristic polynomial     The characteristic roots are with multiplicity two and .  Every characteristic root has a negative real part.  Therefore, every solution approaches zero as .  Some solutions may exhibit oscillatory behavior, while others may consist entirely of nonoscillatory exponential and polynomial-exponential contributions.   "
},
{
  "id": "sec-so1-root-structure-synthesis-13",
  "level": "2",
  "url": "so1.html#sec-so1-root-structure-synthesis-13",
  "type": "Example",
  "number": "3.1.54",
  "title": "",
  "body": "  Compare the possible long-term behavior of solutions associated with the characteristic polynomials     Both characteristic polynomials have roots , but the multiplicities differ.  The first polynomial produces solutions of the form   Every such solution is bounded.  The second polynomial produces solutions of the form   When at least one of the coefficients of the terms containing is nonzero, the solution has unbounded oscillatory behavior.  Thus, the locations of the roots alone do not always determine the complete qualitative structure. Their multiplicities also matter.   "
},
{
  "id": "so2",
  "level": "1",
  "url": "so2.html",
  "type": "Section",
  "number": "3.2",
  "title": "SO2: Linear Nonhomogeneous Differential Equations",
  "body": " SO2: Linear Nonhomogeneous Differential Equations     I can solve linear, non-homogeneous differential equations of any order.      In our study of homogeneous linear differential equations, we investigated how the structure of a differential equation determines the structure of its solution family. In particular, for constant-coefficient differential equations, the roots of the characteristic equation determine the types of functions appearing in the general solution.  However, many differential equations arise from situations in which the behavior of a quantity is influenced by something external to the system. A mechanical system may experience an applied force, an electrical circuit may receive an applied voltage, or a population may experience immigration.  Mathematically, these influences can be represented by nonhomogeneous terms in differential equations.  Our central question is the following: How does the presence of a forcing term change the structure of the solution family of a linear differential equation?     From Homogeneous to Nonhomogeneous Equations  Consider the differential equations Both equations involve the same linear combination of a function and its derivatives. However, they impose different conditions on that combination.  From our previous work, we know that the general solution to the first equation is Every member of this solution family approaches zero as .  Now consider the constant function . Since and , we have Thus, is a solution to the second equation.  What happens if we add this constant function to a solution of the homogeneous equation? Consider Differentiating gives Substituting into the nonhomogeneous equation gives   Consequently, every function of the form satisfies the nonhomogeneous equation.  The homogeneous solutions have not disappeared. Instead, they have been combined with a function that accounts for the nonzero right-hand side of the equation.   Forcing Term  forcing term   In a linear differential equation of the form where , the function is called the forcing term .  When is identically zero, the equation is homogeneous. Otherwise, the equation is nonhomogeneous.     Associated Homogeneous Equation   Given a linear nonhomogeneous differential equation its associated homogeneous equation is the equation     The associated homogeneous equation describes the behavior permitted by the differential equation in the absence of forcing. The nonhomogeneous equation describes how that behavior is modified by the presence of forcing.    The Structure of Nonhomogeneous Solutions  To understand the relationship between homogeneous and nonhomogeneous solutions, it is useful to regard the left-hand side of a linear differential equation as an operation performed on a function.  For example, define Then the equations represent the homogeneous and nonhomogeneous equations considered previously.   Linear Differential Operator   A constant-coefficient linear differential operator is an operation of the form Such an operator satisfies for constants and and sufficiently differentiable functions and .    The linearity of differentiation guarantees the linearity of the differential operator. This property allows us to construct new solutions from known solutions.   Particular Solution   A particular solution to a nonhomogeneous differential equation is any individual function satisfying     In contrast to a general solution, a particular solution need not describe the entire solution family. We only require that it satisfy the differential equation.   Structure of Nonhomogeneous Solutions   Let be a linear differential operator, let be a particular solution to and let represent the general solution to the associated homogeneous equation Then the general solution to the nonhomogeneous equation is given by     Since is linear, we have Therefore, every function of the form satisfies the nonhomogeneous equation.  Conversely, suppose is any solution to the nonhomogeneous equation. Then Hence, is a solution to the associated homogeneous equation. Consequently, for some homogeneous solution .     The general solution combines the homogeneous solution family with a particular solution.        Homogeneous equation   L[y]=0     Nonhomogeneous equation   L[y]=g(x)     Homogeneous solution   y_h     Particular solution   y_p     General solution   y=y_h+y_p                        Notice that this theorem provides more than a procedure for constructing solutions. It also establishes that every solution to the nonhomogeneous equation can be expressed in this way.    Consider the differential equation Explain why both are particular solutions, and determine whether they produce different general solution families.    The constant function satisfies the differential equation.  Since satisfies the associated homogeneous equation, linearity gives Thus, also satisfies the nonhomogeneous equation.  Using the first particular solution gives Using the second particular solution gives Since is arbitrary, so is . Therefore, both expressions describe the same solution family.     A particular solution is not unique. Any two particular solutions to the same linear nonhomogeneous differential equation differ by a homogeneous solution.    Changing the homogeneous component of a solution to .    In this example, the homogeneous component approaches zero as . Consequently, every solution approaches the particular solution .  A component of a solution that disappears over time is often called a transient response . Behavior that persists after transient components have disappeared is called a steady-state response .   Homogeneous solutions are not necessarily transient, and particular solutions do not necessarily describe steady-state behavior. Whether these interpretations are appropriate depends on the differential equation and the particular solution being considered.   Our work with nonhomogeneous differential equations therefore consists of two mathematical problems:   Determine the general solution to the associated homogeneous equation.    Determine one particular solution to the nonhomogeneous equation.   We already know how to accomplish the first task for constant-coefficient equations. Our attention now turns to the second.    The Method of Undetermined Coefficients  Suppose we wish to solve The associated homogeneous equation is whose characteristic equation is Consequently, the homogeneous solution is   We now seek a function whose second derivative minus four times the original function is equal to .  Since the forcing term is a polynomial of degree one, it is reasonable to investigate whether another polynomial of degree one can produce the desired result.  Suppose where and are constants whose values have not yet been determined. Then Substitution into the differential equation gives   This equality must hold for every value of . Consequently, the coefficients of corresponding powers of must agree: Thus,   We have obtained the particular solution Combining this with the homogeneous solution gives   Notice what happened in this example. Rather than directly determining an unknown function, we selected a family of functions and determined which member of that family satisfies the differential equation. The original differential equation was thereby reduced to an algebraic problem.   Method of Undetermined Coefficients   The method of undetermined coefficients is a technique for determining particular solutions to certain linear nonhomogeneous constant-coefficient differential equations.  The method involves selecting an appropriate family of candidate functions containing unknown constant coefficients, substituting the candidate into the differential equation, and determining the coefficients for which the equation is satisfied.    The success of this method depends on our ability to select an appropriate family of candidate functions. To understand how to make that selection, we examine the effects of differentiation on several familiar families of functions.   Polynomial Forcing Terms  Differentiation of a polynomial produces another polynomial of lower degree. For example, Any linear combination of these functions is again a polynomial of degree at most two.  Thus, when the forcing term is a polynomial, a natural starting point is a polynomial of the same degree containing all lower-degree terms.    Determine the general solution to     The characteristic equation associated with the homogeneous equation is Its roots are Hence,   Since the forcing term is a polynomial of degree two, suppose Then Substitution gives Equating coefficients gives Solving this system yields   Therefore, and the general solution is     Although the forcing term in this example contains only an term, the particular solution also contains an term. Differentiation generates lower-degree terms, so those terms must be accounted for in the candidate.    Exponential Forcing Terms  Exponential functions have a particularly useful relationship with differentiation: Repeated differentiation changes only the coefficient of the exponential function.  For a second-order constant-coefficient differential operator we obtain   Therefore, an exponential forcing term suggests a candidate of the form .    Determine the general solution to     The associated characteristic equation is Thus,   Suppose . Then Substituting gives Consequently, .  The general solution is     Notice that the expression multiplying in this calculation is precisely the characteristic polynomial evaluated at .  More generally, if is the characteristic polynomial of , then Consequently, provided , a particular solution to is given by   This observation reveals an important connection between the characteristic polynomial and the response of a differential equation to forcing. It also raises a question: what happens when ?  We will return to this question shortly.    Sinusoidal Forcing Terms  Unlike exponential functions, sine and cosine functions change form under differentiation. However, they change into one another:   Consequently, differentiation preserves the family of functions Even if a forcing term contains only a sine or only a cosine function, its particular solution may require both.    Determine the general solution to     The associated characteristic equation has roots . Thus,   Suppose Then Substitution into the differential equation gives Since sine and cosine are linearly independent, we obtain Solving gives   Consequently,     The forcing term oscillates with a particular frequency. The particular solution also oscillates with that frequency, but its amplitude and phase need not agree with those of the forcing term.    Products of Forcing Functions  The preceding observations can be extended to products of polynomial, exponential, and sinusoidal functions.  For example, consider By the product rule, Differentiation produces another exponential function multiplied by a polynomial of degree at most one.  Similarly, differentiating a product of an exponential function and a sinusoidal function produces a linear combination of functions of the form     Determine a particular solution to     Suppose Differentiating gives Substitution yields Dividing by and equating coefficients gives Thus,   A particular solution is therefore     These examples illustrate the common mathematical property underlying the method of undetermined coefficients: we select a finite family of functions whose linear combinations are preserved under differentiation.    Selecting Candidate Functions  The following table summarizes the initial candidates suggested by several common forcing terms. Here, denotes a polynomial of degree , and and denote general polynomials of degree at most with undetermined coefficients.   Initial candidates for particular solutions.    Forcing term  Initial candidate                             or         or         These are initial candidates, rather than universally valid candidates. Before determining the coefficients, we must examine the relationship between the candidate and the homogeneous solution family.     Overlap with Homogeneous Solutions  Consider the differential equation Its associated characteristic equation is so the homogeneous solution is   Based on the forcing term, we might initially propose the candidate However, this candidate is already a homogeneous solution.  In particular, regardless of the value of , It is therefore impossible for this candidate to produce the nonzero forcing term .  The difficulty is not that we selected the wrong coefficient. The entire family of candidate functions is mapped to zero by the differential operator.   The relationship between exponential forcing and the roots of the characteristic polynomial .    We encountered a related difficulty when studying repeated roots of characteristic equations. In that setting, multiplication by the independent variable allowed us to construct additional linearly independent homogeneous solutions.  A similar modification is useful here. Instead of proposing , suppose     Determine the general solution to     The homogeneous solution is Since the ordinary exponential candidate overlaps with the homogeneous solution, suppose   Differentiating gives Substitution yields Consequently, and .  The general solution is      Why Multiplication by the Independent Variable Works  Let denote differentiation. We can express a constant-coefficient differential operator as where is the characteristic polynomial.  By the product rule, Consequently, applying repeatedly gives   Suppose is a root of multiplicity of the characteristic polynomial. We can then factor the differential operator as where .  If for , then . This explains why the functions belong to the homogeneous solution family.  However, if , then Consequently, Since , this expression is nonzero and is a constant multiple of the desired exponential forcing function.  Thus, multiplication by a sufficient power of allows us to construct a candidate that is no longer annihilated by the differential operator.  The multiplicity of the corresponding characteristic root determines the required power of .    Overlap with Repeated Roots    Determine the general solution to     The characteristic equation is Therefore,   Both and belong to the homogeneous solution family. Since the characteristic root has multiplicity two, we instead suppose   Differentiating gives Substituting into the differential equation gives Thus, .  The general solution is     This example illustrates why multiplication by is not always sufficient. The required modification depends on the multiplicity of the overlapping characteristic root.    Overlap with Polynomial Forcing  The same idea applies to polynomial forcing terms. Since a polynomial can be viewed as a polynomial multiplied by an exponential function whose exponential rate is zero.  Consequently, a zero root of the characteristic polynomial can require a modification to a polynomial candidate.    Determine the general solution to     The characteristic equation is Thus,   An ordinary polynomial candidate would be . However, its constant component overlaps with the homogeneous solution family.  Since zero is a characteristic root of multiplicity one, multiply the entire polynomial candidate by :   Differentiating and substituting gives Equating coefficients yields   Consequently,       Overlap with Sinusoidal Forcing  Recall from our study of complex characteristic roots that Consequently, sinusoidal forcing can be understood in terms of complex exponential functions.  If the characteristic polynomial has roots , then the functions and belong to the homogeneous solution family. The ordinary sinusoidal candidate must therefore be modified.    Determine the general solution to     The characteristic equation is so the characteristic roots are . Hence,   Both components of the ordinary sinusoidal candidate overlap with the homogeneous solution family. Since the corresponding characteristic roots each have multiplicity one, suppose   Differentiating gives Substituting gives Thus,   The general solution is     Notice that the homogeneous solution consists of oscillations with constant amplitude, whereas the particular solution contains an oscillatory component multiplied by .  The forcing term has produced a fundamentally different type of behavior from that permitted by the homogeneous equation alone.    A General Rule for Modifying Candidates  The preceding examples can be unified by considering forcing terms of the form where the polynomials have degree at most .  This expression includes polynomial, exponential, sinusoidal, and many product forcing terms.   Candidate Modification Rule   Consider a linear nonhomogeneous constant-coefficient differential equation whose forcing term is where .  Let denote the multiplicity of as a root of the characteristic polynomial, taking when it is not a root.  A suitable particular-solution candidate is where and are general polynomials of degree at most .  For a forcing term of the form , the corresponding candidate is where is the multiplicity of the real characteristic root , or zero when it is not a root.    In practice, we can interpret this theorem as follows:   Select the ordinary candidate suggested by the forcing term.    Identify the corresponding real or complex characteristic root.    Multiply the entire candidate by , where is the multiplicity of that root.       Determine an appropriate candidate for a particular solution to each differential equation without determining its coefficients.                               The characteristic roots are . The forcing term corresponds to the simple root , so a suitable candidate is     The characteristic roots are . Since these roots are simple, a suitable candidate is     The characteristic root is with multiplicity two. However, the forcing term corresponds to the complex roots , neither of which is a characteristic root. Thus,     The characteristic polynomial is . Zero is a root of multiplicity two, so         Overlap is determined by the corresponding characteristic roots, not simply by whether the candidate and the homogeneous solution contain similar-looking functions.      Superposition of Forcing Terms  Linearity provides another useful way of simplifying nonhomogeneous differential equations. Suppose the forcing term consists of a sum of functions: Rather than determining a particular solution to the entire equation at once, we can consider the two forcing terms separately.   Superposition of Particular Solutions   Suppose is a linear differential operator and Then is a particular solution to for constants and .    By linearity,     Thus, a complicated forcing term can often be decomposed into simpler forcing terms. Each response can be determined independently, and the resulting particular solutions can then be combined.    Determine the general solution to     The associated characteristic equation is so   First, consider Suppose . Substitution gives so   Next, consider Since is a simple characteristic root, suppose Substitution gives so   Finally, consider Suppose Substitution gives Hence,   By superposition, a particular solution to the original differential equation is Therefore, the general solution is     Notice that the modification for overlap was applied only to the exponential component of the forcing term. The polynomial and sinusoidal components did not require the same modification.   When a forcing term is a sum of different types of functions, the appropriate modification should be determined separately for each type.     Nonhomogeneous Initial Value Problems  The general solution to a nonhomogeneous differential equation contains the arbitrary constants arising from the associated homogeneous solution.  Initial conditions determine the values of these constants. However, the initial conditions must be imposed on the complete solution rather than on the homogeneous solution alone.    Solve the initial value problem     From our earlier work, the general solution is Differentiating gives   Applying the initial conditions gives Solving this system yields Consequently,   This solution can also be written as   Although the initial value and initial rate of change are both zero, the solution does not remain zero. Indeed, the differential equation implies The forcing term causes the solution to depart from its initial state.  As , the exponential terms approach zero, so     We can also decompose the solution to a linear initial value problem in a way that separates the influence of the initial conditions from the influence of the forcing term.   Zero-Input and Zero-State Responses   Consider a linear initial value problem with specified initial conditions.  The zero-input response is the solution to the associated homogeneous equation satisfying the original initial conditions.  The zero-state response is the solution to the nonhomogeneous equation satisfying zero initial conditions.    By linearity, the sum of these two responses satisfies both the original differential equation and the original initial conditions.    Decompose the solution to into its zero-input and zero-state responses.    The zero-input response satisfies Applying these initial conditions to gives   From the previous example, the zero-state response is   Adding these responses gives     This decomposition differs from an arbitrary homogeneous-plus-particular decomposition because each component is determined by its own initial value problem.  We will return to this distinction when we investigate the Laplace transform and the response of systems to external influences.    Forcing and Resonance  Our investigation of overlapping sinusoidal forcing revealed that a forcing term can produce behavior fundamentally different from the behavior of the homogeneous equation.  To investigate this phenomenon further, consider the family of initial value problems where and .  The associated homogeneous solution is Thus, the unforced system oscillates with angular frequency .  We will compare what happens when the forcing frequency differs from this frequency with what happens when the two frequencies agree.   Nonresonant Forcing  Suppose . A suitable particular-solution candidate is Substitution gives Consequently,   The general solution is Applying the zero initial conditions yields   For each fixed , this solution is bounded because it is a linear combination of bounded sinusoidal functions.    Resonant Forcing  Now suppose . The differential equation becomes The forcing function overlaps with the homogeneous solution family, so the candidate must be modified to   Substitution gives Hence, The general solution is   Applying the zero initial conditions gives   Unlike the preceding nonresonant solutions, this solution is unbounded. Its oscillations occur within the envelopes    Resonance   In an undamped oscillatory system, resonance occurs when the frequency of a sinusoidal forcing term agrees with a natural frequency of the associated homogeneous system, producing oscillations whose amplitude grows over time.     Comparing resonant and nonresonant responses to sinusoidal forcing.    Although the forcing term remains bounded, the resulting resonant solution is unbounded. Thus, bounded forcing does not necessarily produce bounded solutions.  The algebraic modification of multiplying a candidate by has a meaningful interpretation: it reflects the interaction between the forcing function and the natural behavior of the system.  We will investigate the physical significance of this phenomenon when studying mechanical and electrical systems.     Higher-Order Nonhomogeneous Differential Equations  Although many of our examples have involved second-order differential equations, the underlying ideas do not depend on the order of the equation.  For an th-order linear constant-coefficient differential equation we still have   The associated homogeneous solution is determined by the roots of the characteristic polynomial The particular solution can be determined using the same candidate-selection and modification principles developed for second-order equations.    Determine the general solution to     The associated characteristic equation is Its roots are , , and . Consequently,   Consider the exponential forcing term . Since is a simple characteristic root, suppose Differentiating gives Thus, Equating this expression with gives .  Now consider the constant forcing term . Since zero is a simple characteristic root, suppose Substitution gives so .  Combining the particular solutions gives Therefore, the general solution is     The order of the equation determines the number of independent homogeneous solutions and the number of arbitrary constants. It does not change the underlying structure of the method.  For an th-order constant-coefficient differential equation, specifying initial conditions at a common point determines a unique solution, provided the forcing term is continuous on the interval under consideration.    Synthesis and Limitations  Our study of linear nonhomogeneous differential equations has revealed that the solution family retains the structure of the associated homogeneous solution family while incorporating a response to the forcing term.  The process of solving a linear nonhomogeneous constant-coefficient differential equation by undetermined coefficients can be summarized as follows:   Determine the associated homogeneous equation and its characteristic polynomial.    Use the characteristic roots to construct the homogeneous solution .    Identify the structure of the forcing term. Decompose sums of forcing functions when appropriate.    Select a candidate for each particular solution based on the behavior of the forcing functions under differentiation.    Examine the corresponding characteristic roots and modify each candidate by the appropriate power of .    Substitute the candidates into the differential equation and determine their coefficients.    Combine the homogeneous and particular solutions to obtain     Apply any initial conditions to the complete solution and verify the result.     Although this method is effective for many forcing functions, it is not a universal method for solving linear nonhomogeneous differential equations.  Consider, for example, the differential equations Each equation has the same associated homogeneous equation. However, the forcing functions have substantially different behavior under differentiation.  The exponential function is preserved under differentiation up to multiplication by a constant. In contrast, repeated differentiation of produces an increasing collection of negative powers of , while repeated differentiation of produces reciprocal powers of .  Consequently, the finite candidate families used in the method of undetermined coefficients do not generally provide a suitable approach to these latter forcing functions.  This limitation concerns the method, rather than the existence of solutions to the differential equation.  We have also seen that the forcing term and the characteristic polynomial must be considered together. A forcing function that is easily handled by one differential operator may require a substantially different candidate when acted upon by another differential operator.  Our next investigation returns to the Laplace transform. Rather than constructing candidate functions directly in the original variable, we will transform the differential equation into an algebraic equation in another variable.  This alternative representation will allow us to incorporate initial conditions directly into the solution process and will prepare us to investigate forcing functions that change abruptly or act over very short periods of time.   "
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
  "id": "def-forcing-term",
  "level": "2",
  "url": "so2.html#def-forcing-term",
  "type": "Definition",
  "number": "3.2.1",
  "title": "Forcing Term.",
  "body": " Forcing Term  forcing term   In a linear differential equation of the form where , the function is called the forcing term .  When is identically zero, the equation is homogeneous. Otherwise, the equation is nonhomogeneous.   "
},
{
  "id": "def-associated-homogeneous-equation",
  "level": "2",
  "url": "so2.html#def-associated-homogeneous-equation",
  "type": "Definition",
  "number": "3.2.2",
  "title": "Associated Homogeneous Equation.",
  "body": " Associated Homogeneous Equation   Given a linear nonhomogeneous differential equation its associated homogeneous equation is the equation    "
},
{
  "id": "def-linear-differential-operator",
  "level": "2",
  "url": "so2.html#def-linear-differential-operator",
  "type": "Definition",
  "number": "3.2.3",
  "title": "Linear Differential Operator.",
  "body": " Linear Differential Operator   A constant-coefficient linear differential operator is an operation of the form Such an operator satisfies for constants and and sufficiently differentiable functions and .   "
},
{
  "id": "def-particular-solution",
  "level": "2",
  "url": "so2.html#def-particular-solution",
  "type": "Definition",
  "number": "3.2.4",
  "title": "Particular Solution.",
  "body": " Particular Solution   A particular solution to a nonhomogeneous differential equation is any individual function satisfying    "
},
{
  "id": "thm-so2-general-nonhomogeneous-solution",
  "level": "2",
  "url": "so2.html#thm-so2-general-nonhomogeneous-solution",
  "type": "Theorem",
  "number": "3.2.5",
  "title": "Structure of Nonhomogeneous Solutions.",
  "body": " Structure of Nonhomogeneous Solutions   Let be a linear differential operator, let be a particular solution to and let represent the general solution to the associated homogeneous equation Then the general solution to the nonhomogeneous equation is given by     Since is linear, we have Therefore, every function of the form satisfies the nonhomogeneous equation.  Conversely, suppose is any solution to the nonhomogeneous equation. Then Hence, is a solution to the associated homogeneous equation. Consequently, for some homogeneous solution .   "
},
{
  "id": "fig-so2-solution-structure",
  "level": "2",
  "url": "so2.html#fig-so2-solution-structure",
  "type": "Figure",
  "number": "3.2.6",
  "title": "",
  "body": " The general solution combines the homogeneous solution family with a particular solution.        Homogeneous equation   L[y]=0     Nonhomogeneous equation   L[y]=g(x)     Homogeneous solution   y_h     Particular solution   y_p     General solution   y=y_h+y_p                       "
},
{
  "id": "sec-so2-solution-structure-11",
  "level": "2",
  "url": "so2.html#sec-so2-solution-structure-11",
  "type": "Example",
  "number": "3.2.7",
  "title": "",
  "body": "  Consider the differential equation Explain why both are particular solutions, and determine whether they produce different general solution families.    The constant function satisfies the differential equation.  Since satisfies the associated homogeneous equation, linearity gives Thus, also satisfies the nonhomogeneous equation.  Using the first particular solution gives Using the second particular solution gives Since is arbitrary, so is . Therefore, both expressions describe the same solution family.   "
},
{
  "id": "sec-so2-solution-structure-12",
  "level": "2",
  "url": "so2.html#sec-so2-solution-structure-12",
  "type": "Remark",
  "number": "3.2.8",
  "title": "",
  "body": " A particular solution is not unique. Any two particular solutions to the same linear nonhomogeneous differential equation differ by a homogeneous solution.  "
},
{
  "id": "fig-so2-solution-family",
  "level": "2",
  "url": "so2.html#fig-so2-solution-family",
  "type": "Figure",
  "number": "3.2.9",
  "title": "",
  "body": " Changing the homogeneous component of a solution to .   "
},
{
  "id": "sec-so2-solution-structure-15",
  "level": "2",
  "url": "so2.html#sec-so2-solution-structure-15",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "transient response steady-state response "
},
{
  "id": "sec-so2-solution-structure-16",
  "level": "2",
  "url": "so2.html#sec-so2-solution-structure-16",
  "type": "Remark",
  "number": "3.2.10",
  "title": "",
  "body": " Homogeneous solutions are not necessarily transient, and particular solutions do not necessarily describe steady-state behavior. Whether these interpretations are appropriate depends on the differential equation and the particular solution being considered.  "
},
{
  "id": "def-undetermined-coefficients",
  "level": "2",
  "url": "so2.html#def-undetermined-coefficients",
  "type": "Definition",
  "number": "3.2.11",
  "title": "Method of Undetermined Coefficients.",
  "body": " Method of Undetermined Coefficients   The method of undetermined coefficients is a technique for determining particular solutions to certain linear nonhomogeneous constant-coefficient differential equations.  The method involves selecting an appropriate family of candidate functions containing unknown constant coefficients, substituting the candidate into the differential equation, and determining the coefficients for which the equation is satisfied.   "
},
{
  "id": "sec-so2-polynomial-forcing-4",
  "level": "2",
  "url": "so2.html#sec-so2-polynomial-forcing-4",
  "type": "Example",
  "number": "3.2.12",
  "title": "",
  "body": "  Determine the general solution to     The characteristic equation associated with the homogeneous equation is Its roots are Hence,   Since the forcing term is a polynomial of degree two, suppose Then Substitution gives Equating coefficients gives Solving this system yields   Therefore, and the general solution is    "
},
{
  "id": "sec-so2-exponential-forcing-5",
  "level": "2",
  "url": "so2.html#sec-so2-exponential-forcing-5",
  "type": "Example",
  "number": "3.2.13",
  "title": "",
  "body": "  Determine the general solution to     The associated characteristic equation is Thus,   Suppose . Then Substituting gives Consequently, .  The general solution is    "
},
{
  "id": "sec-so2-sinusoidal-forcing-4",
  "level": "2",
  "url": "so2.html#sec-so2-sinusoidal-forcing-4",
  "type": "Example",
  "number": "3.2.14",
  "title": "",
  "body": "  Determine the general solution to     The associated characteristic equation has roots . Thus,   Suppose Then Substitution into the differential equation gives Since sine and cosine are linearly independent, we obtain Solving gives   Consequently,    "
},
{
  "id": "sec-so2-product-forcing-5",
  "level": "2",
  "url": "so2.html#sec-so2-product-forcing-5",
  "type": "Example",
  "number": "3.2.15",
  "title": "",
  "body": "  Determine a particular solution to     Suppose Differentiating gives Substitution yields Dividing by and equating coefficients gives Thus,   A particular solution is therefore    "
},
{
  "id": "table-so2-undetermined-coefficients",
  "level": "2",
  "url": "so2.html#table-so2-undetermined-coefficients",
  "type": "Table",
  "number": "3.2.16",
  "title": "",
  "body": " Initial candidates for particular solutions.    Forcing term  Initial candidate                             or         or        "
},
{
  "id": "fig-so2-characteristic-overlap",
  "level": "2",
  "url": "so2.html#fig-so2-characteristic-overlap",
  "type": "Figure",
  "number": "3.2.17",
  "title": "",
  "body": " The relationship between exponential forcing and the roots of the characteristic polynomial .   "
},
{
  "id": "sec-so2-overlapping-solutions-9",
  "level": "2",
  "url": "so2.html#sec-so2-overlapping-solutions-9",
  "type": "Example",
  "number": "3.2.18",
  "title": "",
  "body": "  Determine the general solution to     The homogeneous solution is Since the ordinary exponential candidate overlaps with the homogeneous solution, suppose   Differentiating gives Substitution yields Consequently, and .  The general solution is    "
},
{
  "id": "sec-so2-repeated-overlap-2",
  "level": "2",
  "url": "so2.html#sec-so2-repeated-overlap-2",
  "type": "Example",
  "number": "3.2.19",
  "title": "",
  "body": "  Determine the general solution to     The characteristic equation is Therefore,   Both and belong to the homogeneous solution family. Since the characteristic root has multiplicity two, we instead suppose   Differentiating gives Substituting into the differential equation gives Thus, .  The general solution is    "
},
{
  "id": "sec-so2-polynomial-overlap-4",
  "level": "2",
  "url": "so2.html#sec-so2-polynomial-overlap-4",
  "type": "Example",
  "number": "3.2.20",
  "title": "",
  "body": "  Determine the general solution to     The characteristic equation is Thus,   An ordinary polynomial candidate would be . However, its constant component overlaps with the homogeneous solution family.  Since zero is a characteristic root of multiplicity one, multiply the entire polynomial candidate by :   Differentiating and substituting gives Equating coefficients yields   Consequently,    "
},
{
  "id": "sec-so2-sinusoidal-overlap-4",
  "level": "2",
  "url": "so2.html#sec-so2-sinusoidal-overlap-4",
  "type": "Example",
  "number": "3.2.21",
  "title": "",
  "body": "  Determine the general solution to     The characteristic equation is so the characteristic roots are . Hence,   Both components of the ordinary sinusoidal candidate overlap with the homogeneous solution family. Since the corresponding characteristic roots each have multiplicity one, suppose   Differentiating gives Substituting gives Thus,   The general solution is    "
},
{
  "id": "thm-so2-candidate-modification",
  "level": "2",
  "url": "so2.html#thm-so2-candidate-modification",
  "type": "Theorem",
  "number": "3.2.22",
  "title": "Candidate Modification Rule.",
  "body": " Candidate Modification Rule   Consider a linear nonhomogeneous constant-coefficient differential equation whose forcing term is where .  Let denote the multiplicity of as a root of the characteristic polynomial, taking when it is not a root.  A suitable particular-solution candidate is where and are general polynomials of degree at most .  For a forcing term of the form , the corresponding candidate is where is the multiplicity of the real characteristic root , or zero when it is not a root.   "
},
{
  "id": "sec-so2-overlap-generalization-6",
  "level": "2",
  "url": "so2.html#sec-so2-overlap-generalization-6",
  "type": "Example",
  "number": "3.2.23",
  "title": "",
  "body": "  Determine an appropriate candidate for a particular solution to each differential equation without determining its coefficients.                               The characteristic roots are . The forcing term corresponds to the simple root , so a suitable candidate is     The characteristic roots are . Since these roots are simple, a suitable candidate is     The characteristic root is with multiplicity two. However, the forcing term corresponds to the complex roots , neither of which is a characteristic root. Thus,     The characteristic polynomial is . Zero is a root of multiplicity two, so       "
},
{
  "id": "sec-so2-overlap-generalization-7",
  "level": "2",
  "url": "so2.html#sec-so2-overlap-generalization-7",
  "type": "Remark",
  "number": "3.2.24",
  "title": "",
  "body": " Overlap is determined by the corresponding characteristic roots, not simply by whether the candidate and the homogeneous solution contain similar-looking functions.  "
},
{
  "id": "thm-so2-forcing-superposition",
  "level": "2",
  "url": "so2.html#thm-so2-forcing-superposition",
  "type": "Theorem",
  "number": "3.2.25",
  "title": "Superposition of Particular Solutions.",
  "body": " Superposition of Particular Solutions   Suppose is a linear differential operator and Then is a particular solution to for constants and .    By linearity,    "
},
{
  "id": "sec-so2-superposition-forcing-5",
  "level": "2",
  "url": "so2.html#sec-so2-superposition-forcing-5",
  "type": "Example",
  "number": "3.2.26",
  "title": "",
  "body": "  Determine the general solution to     The associated characteristic equation is so   First, consider Suppose . Substitution gives so   Next, consider Since is a simple characteristic root, suppose Substitution gives so   Finally, consider Suppose Substitution gives Hence,   By superposition, a particular solution to the original differential equation is Therefore, the general solution is    "
},
{
  "id": "sec-so2-superposition-forcing-7",
  "level": "2",
  "url": "so2.html#sec-so2-superposition-forcing-7",
  "type": "Remark",
  "number": "3.2.27",
  "title": "",
  "body": " When a forcing term is a sum of different types of functions, the appropriate modification should be determined separately for each type.  "
},
{
  "id": "sec-so2-initial-value-problems-4",
  "level": "2",
  "url": "so2.html#sec-so2-initial-value-problems-4",
  "type": "Example",
  "number": "3.2.28",
  "title": "",
  "body": "  Solve the initial value problem     From our earlier work, the general solution is Differentiating gives   Applying the initial conditions gives Solving this system yields Consequently,   This solution can also be written as   Although the initial value and initial rate of change are both zero, the solution does not remain zero. Indeed, the differential equation implies The forcing term causes the solution to depart from its initial state.  As , the exponential terms approach zero, so    "
},
{
  "id": "def-zero-input-zero-state",
  "level": "2",
  "url": "so2.html#def-zero-input-zero-state",
  "type": "Definition",
  "number": "3.2.29",
  "title": "Zero-Input and Zero-State Responses.",
  "body": " Zero-Input and Zero-State Responses   Consider a linear initial value problem with specified initial conditions.  The zero-input response is the solution to the associated homogeneous equation satisfying the original initial conditions.  The zero-state response is the solution to the nonhomogeneous equation satisfying zero initial conditions.   "
},
{
  "id": "sec-so2-initial-value-problems-8",
  "level": "2",
  "url": "so2.html#sec-so2-initial-value-problems-8",
  "type": "Example",
  "number": "3.2.30",
  "title": "",
  "body": "  Decompose the solution to into its zero-input and zero-state responses.    The zero-input response satisfies Applying these initial conditions to gives   From the previous example, the zero-state response is   Adding these responses gives    "
},
{
  "id": "def-so2-resonance",
  "level": "2",
  "url": "so2.html#def-so2-resonance",
  "type": "Definition",
  "number": "3.2.31",
  "title": "Resonance.",
  "body": " Resonance   In an undamped oscillatory system, resonance occurs when the frequency of a sinusoidal forcing term agrees with a natural frequency of the associated homogeneous system, producing oscillations whose amplitude grows over time.   "
},
{
  "id": "fig-so2-resonance",
  "level": "2",
  "url": "so2.html#fig-so2-resonance",
  "type": "Figure",
  "number": "3.2.32",
  "title": "",
  "body": " Comparing resonant and nonresonant responses to sinusoidal forcing.   "
},
{
  "id": "sec-so2-higher-order-5",
  "level": "2",
  "url": "so2.html#sec-so2-higher-order-5",
  "type": "Example",
  "number": "3.2.33",
  "title": "",
  "body": "  Determine the general solution to     The associated characteristic equation is Its roots are , , and . Consequently,   Consider the exponential forcing term . Since is a simple characteristic root, suppose Differentiating gives Thus, Equating this expression with gives .  Now consider the constant forcing term . Since zero is a simple characteristic root, suppose Substitution gives so .  Combining the particular solutions gives Therefore, the general solution is    "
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
  "body": " SO5: The Laplace Transform (Convolutions)     I can use the Laplace transform to compute the convolution of two functions.      Convolutions   Convolution  convolution   Given two functions and , we define the convolution of and to be the integral for      A few words about the convolution:   The convolution of two functions (of ) is again a function of .    The convolution of two functions intuitively tells us how one function changes the shape of another.    The Laplace transform of a convolution is the product of Laplace transforms, which is an unusual (but helpful!) property to have.        The convolution of the functions and (for constant ) is given by       Find the convolution of and .      Convolutions & The Laplace Transform   Laplace Transform of a Convolution  For piecewise continuous functions and ,   This directly implies another characterization of the convolution, namely that provided that are of exponential order.     We can compute by using the above statement.   and , so After partial fraction decomposition, we get so that which is given by      "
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
  "body": " SO6: Applications of Second-Order Differential Equations     I can solve applied problems resulting from second-order differential equations.      Harmonic Motion    In this example, we will develop the equation for free damped motion in a mass-spring-damper system.  Suppose that we have a mass attached to a spring (with sprint constant ) which moves in a straight line. Further suppose that the mass is connected to some sort of shock absorber, called a damper, which has coefficient .  Newton's second law of motion tells us that If we consider a position function , then we can recast Newton's second law as In the spring system, we also must consider Hooke's law: Since the spring force opposes the displacement from equilibrium, we have If we further assume that the damping constant is nonzero, and that damping is proportional to velocity, we have that or   The equation can be rewritten as where and .  The equation represents free motion because we assume no forcing term; forced harmonic motion occurs when we have a forcing term on the right hand side (generally in terms of cosine).     Overdamped\/Critically Damped\/Underdamped Systems  overdamped system  critically damped system  underdamped system   Consider a mass-spring-damper system with mass , damping coefficient , and spring constant , modeled by the equation with and .  The system is said to be overdamped if , critically damped if , and underdamped if .     To understand the distinction between overdamped, critically damped, and underdamped systems, consider the characteristic equation associated with the differential equation : By the quadratic formula, the roots of the characteristic equation are given by Notice that our classification of the system depends on the nature of the roots of the characteristic equation.  Assuming that the damping coefficient is positive, we have the following:   If the system is overdamped, then the characteristic equation has two distinct negative real roots. The mass returns to its equilibrium position without oscillating about that position.    If the system is critically damped, then the characteristic equation has a repeated negative real root. Critical damping represents the boundary between oscillatory and nonoscillatory motion.    If the system is underdamped, then the characteristic equation has two complex conjugate roots with negative real parts. The mass oscillates about its equilibrium position, but the amplitude of the oscillations decreases as time increases.   In each of these cases, the position of the mass approaches its equilibrium position as . The distinction between the three cases lies in the manner in which the mass approaches that position.     Suppose that we have a mass-spring-damper system with a mass of 1 kilogram and a spring constant of 4 newtons per meter. The mass is initially displaced 1 meter from its equilibrium position and is released from rest. Further suppose that there is no external force acting on the system.  We will investigate how changing the damping coefficient affects the motion of the mass. Since and , our initial value problem is given by Notice that and . Thus, the classification of the system depends on whether is greater than, equal to, or less than 4.  First, suppose that the damping coefficient is given by . Our differential equation is given by Since , the system is underdamped. The characteristic equation is given by which has roots . As a result, the general solution to the differential equation is given by Applying our initial conditions gives Thus, the position of the mass at time is given by Notice that the solution consists of a periodic function multiplied by a decreasing exponential function. As a result, the mass oscillates about its equilibrium position with decreasing amplitude.  Now suppose that the damping coefficient is given by . Our differential equation is given by Since , the system is critically damped. The characteristic equation is given by which has a repeated root of . As a result, the general solution to the differential equation is given by Applying our initial conditions gives Thus, the position of the mass at time is given by In contrast to the previous case, the mass approaches its equilibrium position without oscillating about that position.  Finally, suppose that the damping coefficient is given by . Our differential equation is given by Since , the system is overdamped. The characteristic equation is given by which has roots and . As a result, the general solution to the differential equation is given by Applying our initial conditions gives Solving the system of equations gives and . Thus, the position of the mass at time is given by As in the critically damped case, the mass approaches its equilibrium position without oscillating about that position.  Comparing the three solutions, notice that increasing the damping coefficient does not necessarily cause the mass to return to its equilibrium position more quickly. In this example, the critically damped system approaches its equilibrium position more quickly than the overdamped system, despite having a smaller damping coefficient.      Circuits    In this example, we will develop the differential equation which models the behavior of an electrical circuit containing a resistor, an inductor, and a capacitor connected in series. Such a circuit is referred to as an RLC circuit .  Let denote the charge on the capacitor at time , measured in coulombs. The current in the circuit, , is given by the rate of change of charge with respect to time, so that Current is measured in amperes (coulombs per second).  Suppose that our circuit consists of the following:   A resistor with resistance , measured in ohms ( ).    An inductor with inductance , measured in henries (H).    A capacitor with capacitance , measured in farads (F).    A voltage source which supplies a voltage , measured in volts (V).   Each of the three components of the circuit contributes a voltage drop. By Ohm's law, the voltage drop across the resistor is proportional to the current in the circuit, so that The voltage drop across the inductor is proportional to the rate of change of current with respect to time, so that Finally, the voltage drop across the capacitor is proportional to the charge on the capacitor, so that   Since the components of our circuit are connected in series, the same current passes through each of the components. Kirchhoff's voltage law tells us that the sum of the voltage drops across the components is equal to the voltage supplied to the circuit. That is, Substituting our expressions for the voltage drops gives Since and , we have      RLC Circuit  RLC circuit   Consider a series circuit with inductance , resistance , capacitance , and applied voltage . The charge on the capacitor is modeled by the second-order differential equation The current in the circuit is given by .  The initial conditions associated with the differential equation are the initial charge on the capacitor, , and the initial current in the circuit, .     Notice the similarity between the differential equation which models an RLC circuit and the differential equation which models a mass-spring-damper system: The inductance plays a role similar to that of the mass, the resistance plays a role similar to that of the damping coefficient, and the reciprocal of the capacitance plays a role similar to that of the spring constant.  If we assume that there is no applied voltage, then the equation for the charge on the capacitor can be rewritten as where and . As a result, we can classify the behavior of an RLC circuit in much the same way as we classify the behavior of a mass-spring-damper system ( ).  In particular, for a circuit with positive resistance,   If , the circuit is overdamped.    If , the circuit is critically damped.    If , the circuit is underdamped.   Just as the damper in a mass-spring-damper system dissipates mechanical energy, the resistor in an RLC circuit dissipates electrical energy.     Suppose that we have a circuit with an inductance of 1 henry, a resistance of 2 ohms, and a capacitance of farads. The initial charge on the capacitor is 2 coulombs, and the initial current in the circuit is 0 amperes. If there is no applied voltage, determine the charge on the capacitor and the current in the circuit at time .  Since , , , and , our initial value problem is given by The characteristic equation is given by which has roots . As a result, the general solution to the differential equation is given by   To determine the values of and , we need to consider our initial conditions. Since , we have that . Differentiating our general solution gives Since , we have that so that . Thus, the charge on the capacitor is given by and the current in the circuit is given by   Notice that both the charge on the capacitor and the current in the circuit oscillate, but the amplitudes of the oscillations decrease as time increases. This is an example of an underdamped circuit. In the absence of an applied voltage, both the charge and the current approach zero as .      Suppose that we have a circuit with an inductance of 1 henry, a resistance of 3 ohms, and a capacitance of farads. A constant voltage of 6 volts is applied to the circuit. If the initial charge on the capacitor and the initial current in the circuit are both zero, determine the charge on the capacitor and the current in the circuit at time .  Our initial value problem is given by The characteristic equation associated with the homogeneous equation is given by which has roots and . Thus, the complementary solution is given by Since our forcing term is constant, we will suppose that our particular solution is given by . Plugging into the differential equation gives so that . As a result, the general solution is given by   Differentiating our general solution gives From our initial conditions, we have the system Solving the system gives and . Thus, the charge on the capacitor is given by and the current in the circuit is given by   What happens to the charge on the capacitor and the current in the circuit as ? Notice that That is, the charge on the capacitor approaches 3 coulombs, while the current in the circuit approaches zero, despite the fact that a constant voltage is being applied to the circuit.  We could have anticipated this behavior by considering the differential equation itself. If the charge on the capacitor is constant, then , so that Thus, the equilibrium charge on the capacitor is given by . In this example, that charge is coulombs.     In the preceding example, the solution can be separated into two components: The transient solution is the portion of the solution which approaches zero as . The steady-state solution describes the behavior of the circuit after the effects of the transient solution have become negligible.  If the applied voltage is periodic rather than constant, the steady-state solution may also be periodic. For example, an applied voltage of the form results in the differential equation which can be solved using the techniques developed for nonhomogeneous differential equations in or using the Laplace transform in .    "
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
  "body": "  In this example, we will develop the equation for free damped motion in a mass-spring-damper system.  Suppose that we have a mass attached to a spring (with sprint constant ) which moves in a straight line. Further suppose that the mass is connected to some sort of shock absorber, called a damper, which has coefficient .  Newton's second law of motion tells us that If we consider a position function , then we can recast Newton's second law as In the spring system, we also must consider Hooke's law: Since the spring force opposes the displacement from equilibrium, we have If we further assume that the damping constant is nonzero, and that damping is proportional to velocity, we have that or   The equation can be rewritten as where and .  The equation represents free motion because we assume no forcing term; forced harmonic motion occurs when we have a forcing term on the right hand side (generally in terms of cosine).   "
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
  "body": " To understand the distinction between overdamped, critically damped, and underdamped systems, consider the characteristic equation associated with the differential equation : By the quadratic formula, the roots of the characteristic equation are given by Notice that our classification of the system depends on the nature of the roots of the characteristic equation.  Assuming that the damping coefficient is positive, we have the following:   If the system is overdamped, then the characteristic equation has two distinct negative real roots. The mass returns to its equilibrium position without oscillating about that position.    If the system is critically damped, then the characteristic equation has a repeated negative real root. Critical damping represents the boundary between oscillatory and nonoscillatory motion.    If the system is underdamped, then the characteristic equation has two complex conjugate roots with negative real parts. The mass oscillates about its equilibrium position, but the amplitude of the oscillations decreases as time increases.   In each of these cases, the position of the mass approaches its equilibrium position as . The distinction between the three cases lies in the manner in which the mass approaches that position.  "
},
{
  "id": "sec-second-order-apps-harmonic-5",
  "level": "2",
  "url": "so6.html#sec-second-order-apps-harmonic-5",
  "type": "Example",
  "number": "3.6.4",
  "title": "",
  "body": "  Suppose that we have a mass-spring-damper system with a mass of 1 kilogram and a spring constant of 4 newtons per meter. The mass is initially displaced 1 meter from its equilibrium position and is released from rest. Further suppose that there is no external force acting on the system.  We will investigate how changing the damping coefficient affects the motion of the mass. Since and , our initial value problem is given by Notice that and . Thus, the classification of the system depends on whether is greater than, equal to, or less than 4.  First, suppose that the damping coefficient is given by . Our differential equation is given by Since , the system is underdamped. The characteristic equation is given by which has roots . As a result, the general solution to the differential equation is given by Applying our initial conditions gives Thus, the position of the mass at time is given by Notice that the solution consists of a periodic function multiplied by a decreasing exponential function. As a result, the mass oscillates about its equilibrium position with decreasing amplitude.  Now suppose that the damping coefficient is given by . Our differential equation is given by Since , the system is critically damped. The characteristic equation is given by which has a repeated root of . As a result, the general solution to the differential equation is given by Applying our initial conditions gives Thus, the position of the mass at time is given by In contrast to the previous case, the mass approaches its equilibrium position without oscillating about that position.  Finally, suppose that the damping coefficient is given by . Our differential equation is given by Since , the system is overdamped. The characteristic equation is given by which has roots and . As a result, the general solution to the differential equation is given by Applying our initial conditions gives Solving the system of equations gives and . Thus, the position of the mass at time is given by As in the critically damped case, the mass approaches its equilibrium position without oscillating about that position.  Comparing the three solutions, notice that increasing the damping coefficient does not necessarily cause the mass to return to its equilibrium position more quickly. In this example, the critically damped system approaches its equilibrium position more quickly than the overdamped system, despite having a smaller damping coefficient.   "
},
{
  "id": "sec-second-order-apps-circuits-2",
  "level": "2",
  "url": "so6.html#sec-second-order-apps-circuits-2",
  "type": "Example",
  "number": "3.6.5",
  "title": "",
  "body": "  In this example, we will develop the differential equation which models the behavior of an electrical circuit containing a resistor, an inductor, and a capacitor connected in series. Such a circuit is referred to as an RLC circuit .  Let denote the charge on the capacitor at time , measured in coulombs. The current in the circuit, , is given by the rate of change of charge with respect to time, so that Current is measured in amperes (coulombs per second).  Suppose that our circuit consists of the following:   A resistor with resistance , measured in ohms ( ).    An inductor with inductance , measured in henries (H).    A capacitor with capacitance , measured in farads (F).    A voltage source which supplies a voltage , measured in volts (V).   Each of the three components of the circuit contributes a voltage drop. By Ohm's law, the voltage drop across the resistor is proportional to the current in the circuit, so that The voltage drop across the inductor is proportional to the rate of change of current with respect to time, so that Finally, the voltage drop across the capacitor is proportional to the charge on the capacitor, so that   Since the components of our circuit are connected in series, the same current passes through each of the components. Kirchhoff's voltage law tells us that the sum of the voltage drops across the components is equal to the voltage supplied to the circuit. That is, Substituting our expressions for the voltage drops gives Since and , we have    "
},
{
  "id": "def-rlc-circuit",
  "level": "2",
  "url": "so6.html#def-rlc-circuit",
  "type": "Definition",
  "number": "3.6.6",
  "title": "RLC Circuit.",
  "body": " RLC Circuit  RLC circuit   Consider a series circuit with inductance , resistance , capacitance , and applied voltage . The charge on the capacitor is modeled by the second-order differential equation The current in the circuit is given by .  The initial conditions associated with the differential equation are the initial charge on the capacitor, , and the initial current in the circuit, .   "
},
{
  "id": "sec-second-order-apps-circuits-4",
  "level": "2",
  "url": "so6.html#sec-second-order-apps-circuits-4",
  "type": "Remark",
  "number": "3.6.7",
  "title": "",
  "body": " Notice the similarity between the differential equation which models an RLC circuit and the differential equation which models a mass-spring-damper system: The inductance plays a role similar to that of the mass, the resistance plays a role similar to that of the damping coefficient, and the reciprocal of the capacitance plays a role similar to that of the spring constant.  If we assume that there is no applied voltage, then the equation for the charge on the capacitor can be rewritten as where and . As a result, we can classify the behavior of an RLC circuit in much the same way as we classify the behavior of a mass-spring-damper system ( ).  In particular, for a circuit with positive resistance,   If , the circuit is overdamped.    If , the circuit is critically damped.    If , the circuit is underdamped.   Just as the damper in a mass-spring-damper system dissipates mechanical energy, the resistor in an RLC circuit dissipates electrical energy.  "
},
{
  "id": "sec-second-order-apps-circuits-5",
  "level": "2",
  "url": "so6.html#sec-second-order-apps-circuits-5",
  "type": "Example",
  "number": "3.6.8",
  "title": "",
  "body": "  Suppose that we have a circuit with an inductance of 1 henry, a resistance of 2 ohms, and a capacitance of farads. The initial charge on the capacitor is 2 coulombs, and the initial current in the circuit is 0 amperes. If there is no applied voltage, determine the charge on the capacitor and the current in the circuit at time .  Since , , , and , our initial value problem is given by The characteristic equation is given by which has roots . As a result, the general solution to the differential equation is given by   To determine the values of and , we need to consider our initial conditions. Since , we have that . Differentiating our general solution gives Since , we have that so that . Thus, the charge on the capacitor is given by and the current in the circuit is given by   Notice that both the charge on the capacitor and the current in the circuit oscillate, but the amplitudes of the oscillations decrease as time increases. This is an example of an underdamped circuit. In the absence of an applied voltage, both the charge and the current approach zero as .   "
},
{
  "id": "sec-second-order-apps-circuits-6",
  "level": "2",
  "url": "so6.html#sec-second-order-apps-circuits-6",
  "type": "Example",
  "number": "3.6.9",
  "title": "",
  "body": "  Suppose that we have a circuit with an inductance of 1 henry, a resistance of 3 ohms, and a capacitance of farads. A constant voltage of 6 volts is applied to the circuit. If the initial charge on the capacitor and the initial current in the circuit are both zero, determine the charge on the capacitor and the current in the circuit at time .  Our initial value problem is given by The characteristic equation associated with the homogeneous equation is given by which has roots and . Thus, the complementary solution is given by Since our forcing term is constant, we will suppose that our particular solution is given by . Plugging into the differential equation gives so that . As a result, the general solution is given by   Differentiating our general solution gives From our initial conditions, we have the system Solving the system gives and . Thus, the charge on the capacitor is given by and the current in the circuit is given by   What happens to the charge on the capacitor and the current in the circuit as ? Notice that That is, the charge on the capacitor approaches 3 coulombs, while the current in the circuit approaches zero, despite the fact that a constant voltage is being applied to the circuit.  We could have anticipated this behavior by considering the differential equation itself. If the charge on the capacitor is constant, then , so that Thus, the equilibrium charge on the capacitor is given by . In this example, that charge is coulombs.   "
},
{
  "id": "sec-second-order-apps-circuits-7",
  "level": "2",
  "url": "so6.html#sec-second-order-apps-circuits-7",
  "type": "Remark",
  "number": "3.6.10",
  "title": "",
  "body": " In the preceding example, the solution can be separated into two components: The transient solution is the portion of the solution which approaches zero as . The steady-state solution describes the behavior of the circuit after the effects of the transient solution have become negligible.  If the applied voltage is periodic rather than constant, the steady-state solution may also be periodic. For example, an applied voltage of the form results in the differential equation which can be solved using the techniques developed for nonhomogeneous differential equations in or using the Laplace transform in .  "
},
{
  "id": "worksheet-SO1",
  "level": "1",
  "url": "worksheet-SO1.html",
  "type": "Worksheet",
  "number": "4.1",
  "title": "SO1: Linear Homogeneous Differential Equations",
  "body": " SO1: Linear Homogeneous Differential Equations      I can solve linear, homogeneous differential equations of any order.     In our study of first-order differential equations, we investigated relationships between functions and their rates of change.  We now investigate how relationships involving several derivatives of a function determine the structure of an entire solution family.  Throughout these investigations, we restrict our attention to linear homogeneous differential equations with constant coefficients.  Our guiding question is: How does the algebraic structure of a linear homogeneous differential equation determine the structure of its solution family?         Why Exponential Functions?   Consider the differential equation   Rather than immediately attempting to solve this equation, we will investigate whether certain functions are particularly well suited to its structure.    Predict   Why might exponential functions be useful when a differential equation involves a linear combination of a function and its derivatives?     Investigate   Distribute the following functions among your group members:   Determine which functions satisfy the differential equation. Compare the structure of your computations.     Generalize   Suppose , where is an unknown constant.  Substitute this function into the differential equation and determine the condition that must satisfy.     Interpret   Explain why determining an exponential solution to this differential equation reduces to solving an algebraic equation.  What information about the differential equation is retained in that algebraic equation?           From Individual Solutions to Solution Families   From the preceding investigation, we know that and satisfy     Investigate   Determine whether each of the following functions satisfies the differential equation.      Justify   Show that satisfies the differential equation for every choice of the constants and .     Generalize   Suppose and satisfy the same linear homogeneous differential equation.  Explain why must also satisfy that equation.     Discuss   A student claims that any operation combining two solutions must produce another solution.  Evaluate this claim using evidence from your investigation.           When Do Solutions Describe an Entire Family?   Consider the following two families of solutions to :   Both expressions contain two arbitrary constants.    Predict   Do these expressions describe the same solution family? Does the presence of two arbitrary constants guarantee that a family describes all solutions to a second-order differential equation?     Investigate Initial Conditions   Determine whether each family contains a function satisfying each set of initial conditions.    Initial conditions  Family A  Family B                      Compare   Rewrite Family B using only one arbitrary constant.  Why is the same simplification not possible for Family A?     Generalize   Explain the importance of linear independence when constructing the general solution to a linear homogeneous differential equation.           When Characteristic Roots Repeat   Consider the differential equation     Identify the Difficulty   Determine the characteristic equation and its roots.  Explain why writing does not produce two linearly independent solutions.     Investigate   Distribute the following candidates among your group members:   Determine which candidates satisfy the differential equation and which provide a new linearly independent solution.     Explain   Suppose . Determine expressions for and .  Substitute these expressions into the differential equation and simplify to obtain a differential equation involving only .     Generalize   Solve the resulting differential equation for and use it to construct the general solution for .  Explain why multiplication by provides the additional solution we need.           When Characteristic Roots Are Complex   Consider the differential equation     Investigate the Characteristic Roots   Determine the characteristic roots.  Explain why no real exponential function of the form , with , satisfies the differential equation.     Change Representations   Recall Euler's formula:   Use Euler's formula to express in terms of real-valued functions.  Identify two real-valued functions suggested by this expression.     Verify   Divide your group into two teams. Each team should verify that one of the real-valued functions identified above satisfies the original differential equation.  Combine these functions to construct the general solution.     Interpret   What role does the real part of the characteristic roots play in the behavior of the solution?  What role does the imaginary part play?           Predicting Behavior from Characteristic Roots   We have investigated how characteristic roots determine the form of the general solution. We now investigate what those roots tell us about solution behavior.    Investigate and Compare   Distribute the following characteristic root pairs among your group members.    Case  Characteristic roots    A     B     C     D     E     F     For each case, construct the general solution and describe its possible long-term behavior.     Organize   Identify the cases for which each statement is true.   Every solution approaches zero as .    Every solution is bounded for .    Some solutions are unbounded as .    Every nonzero solution oscillates indefinitely.        Generalize   Describe a relationship between the real parts of the characteristic roots and the long-term behavior of solutions.           Collective Synthesis   Connect the Ideas   Construct a diagram connecting the following concepts.  Differential equation  Characteristic polynomial  Characteristic roots  Root multiplicity  Linear independence  General solution  Initial conditions  Long-term behavior    Label the connections to explain how one concept provides information about another.     Evaluate a Claim   A student claims that solving the characteristic equation is equivalent to solving the differential equation.  In what sense is this claim reasonable? What additional mathematical work is required?     Look Ahead   Consider the equations   Which aspects of our current solution method might remain useful for the second equation? What new difficulty must be addressed?           Extension: Initial Conditions and Solution Behavior   Consider the differential equation     Determine the General Solution   Determine the characteristic roots and construct the general solution.     Investigate Initial Conditions   Solve the initial value problem corresponding to each set of initial conditions.      Compare   Describe the long-term behavior of each solution. Explain why solutions to the same differential equation can exhibit different behaviors.     Generalize   Suppose the initial conditions are   Determine a relationship between and that guarantees that the solution approaches zero as .           Extension: Higher-Order Differential Equations   Distinct and Repeated Real Roots   Determine the general solution to   Explain how the multiplicities of the characteristic roots determine the form of your solution.     Repeated Complex Roots   Determine the general solution to   How many linearly independent real-valued solutions are required?     Construct a Solution Family   Suppose a fifth-order linear homogeneous differential equation has characteristic roots   Construct its general solution.     Generalize   Explain how the order of a linear homogeneous differential equation is related to the number of linearly independent functions required in its general solution.           Extension: Reverse Engineering Differential Equations   Throughout our investigations, we have constructed solution families from differential equations. We now reverse that process.    Distinct Real Roots   Construct a second-order linear homogeneous constant-coefficient differential equation whose general solution is      Repeated Roots   Construct a third-order linear homogeneous constant-coefficient differential equation whose general solution is      Complex Roots   Construct a second-order linear homogeneous constant-coefficient differential equation whose general solution is      Create and Exchange   Construct a solution family involving at least one repeated characteristic root and one pair of complex characteristic roots.  Exchange your solution family with another group and construct the corresponding differential equations.     Reflect   Is the differential equation determined uniquely by its general solution family? Explain.      "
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
  "body": " Why Exponential Functions?   Consider the differential equation   Rather than immediately attempting to solve this equation, we will investigate whether certain functions are particularly well suited to its structure.    Predict   Why might exponential functions be useful when a differential equation involves a linear combination of a function and its derivatives?     Investigate   Distribute the following functions among your group members:   Determine which functions satisfy the differential equation. Compare the structure of your computations.     Generalize   Suppose , where is an unknown constant.  Substitute this function into the differential equation and determine the condition that must satisfy.     Interpret   Explain why determining an exponential solution to this differential equation reduces to solving an algebraic equation.  What information about the differential equation is retained in that algebraic equation?    "
},
{
  "id": "SO1-investigation-2",
  "level": "2",
  "url": "worksheet-SO1.html#SO1-investigation-2",
  "type": "Worksheet Exercise",
  "number": "4.1.2",
  "title": "From Individual Solutions to Solution Families.",
  "body": " From Individual Solutions to Solution Families   From the preceding investigation, we know that and satisfy     Investigate   Determine whether each of the following functions satisfies the differential equation.      Justify   Show that satisfies the differential equation for every choice of the constants and .     Generalize   Suppose and satisfy the same linear homogeneous differential equation.  Explain why must also satisfy that equation.     Discuss   A student claims that any operation combining two solutions must produce another solution.  Evaluate this claim using evidence from your investigation.    "
},
{
  "id": "SO1-investigation-3",
  "level": "2",
  "url": "worksheet-SO1.html#SO1-investigation-3",
  "type": "Worksheet Exercise",
  "number": "4.1.3",
  "title": "When Do Solutions Describe an Entire Family?",
  "body": " When Do Solutions Describe an Entire Family?   Consider the following two families of solutions to :   Both expressions contain two arbitrary constants.    Predict   Do these expressions describe the same solution family? Does the presence of two arbitrary constants guarantee that a family describes all solutions to a second-order differential equation?     Investigate Initial Conditions   Determine whether each family contains a function satisfying each set of initial conditions.    Initial conditions  Family A  Family B                      Compare   Rewrite Family B using only one arbitrary constant.  Why is the same simplification not possible for Family A?     Generalize   Explain the importance of linear independence when constructing the general solution to a linear homogeneous differential equation.    "
},
{
  "id": "SO1-investigation-4",
  "level": "2",
  "url": "worksheet-SO1.html#SO1-investigation-4",
  "type": "Worksheet Exercise",
  "number": "4.1.4",
  "title": "When Characteristic Roots Repeat.",
  "body": " When Characteristic Roots Repeat   Consider the differential equation     Identify the Difficulty   Determine the characteristic equation and its roots.  Explain why writing does not produce two linearly independent solutions.     Investigate   Distribute the following candidates among your group members:   Determine which candidates satisfy the differential equation and which provide a new linearly independent solution.     Explain   Suppose . Determine expressions for and .  Substitute these expressions into the differential equation and simplify to obtain a differential equation involving only .     Generalize   Solve the resulting differential equation for and use it to construct the general solution for .  Explain why multiplication by provides the additional solution we need.    "
},
{
  "id": "SO1-investigation-5",
  "level": "2",
  "url": "worksheet-SO1.html#SO1-investigation-5",
  "type": "Worksheet Exercise",
  "number": "4.1.5",
  "title": "When Characteristic Roots Are Complex.",
  "body": " When Characteristic Roots Are Complex   Consider the differential equation     Investigate the Characteristic Roots   Determine the characteristic roots.  Explain why no real exponential function of the form , with , satisfies the differential equation.     Change Representations   Recall Euler's formula:   Use Euler's formula to express in terms of real-valued functions.  Identify two real-valued functions suggested by this expression.     Verify   Divide your group into two teams. Each team should verify that one of the real-valued functions identified above satisfies the original differential equation.  Combine these functions to construct the general solution.     Interpret   What role does the real part of the characteristic roots play in the behavior of the solution?  What role does the imaginary part play?    "
},
{
  "id": "SO1-investigation-6",
  "level": "2",
  "url": "worksheet-SO1.html#SO1-investigation-6",
  "type": "Worksheet Exercise",
  "number": "4.1.6",
  "title": "Predicting Behavior from Characteristic Roots.",
  "body": " Predicting Behavior from Characteristic Roots   We have investigated how characteristic roots determine the form of the general solution. We now investigate what those roots tell us about solution behavior.    Investigate and Compare   Distribute the following characteristic root pairs among your group members.    Case  Characteristic roots    A     B     C     D     E     F     For each case, construct the general solution and describe its possible long-term behavior.     Organize   Identify the cases for which each statement is true.   Every solution approaches zero as .    Every solution is bounded for .    Some solutions are unbounded as .    Every nonzero solution oscillates indefinitely.        Generalize   Describe a relationship between the real parts of the characteristic roots and the long-term behavior of solutions.    "
},
{
  "id": "SO1-synthesis",
  "level": "2",
  "url": "worksheet-SO1.html#SO1-synthesis",
  "type": "Worksheet Exercise",
  "number": "4.1.7",
  "title": "Collective Synthesis.",
  "body": " Collective Synthesis   Connect the Ideas   Construct a diagram connecting the following concepts.  Differential equation  Characteristic polynomial  Characteristic roots  Root multiplicity  Linear independence  General solution  Initial conditions  Long-term behavior    Label the connections to explain how one concept provides information about another.     Evaluate a Claim   A student claims that solving the characteristic equation is equivalent to solving the differential equation.  In what sense is this claim reasonable? What additional mathematical work is required?     Look Ahead   Consider the equations   Which aspects of our current solution method might remain useful for the second equation? What new difficulty must be addressed?    "
},
{
  "id": "SO1-extension-1",
  "level": "2",
  "url": "worksheet-SO1.html#SO1-extension-1",
  "type": "Worksheet Exercise",
  "number": "4.1.8",
  "title": "Extension: Initial Conditions and Solution Behavior.",
  "body": " Extension: Initial Conditions and Solution Behavior   Consider the differential equation     Determine the General Solution   Determine the characteristic roots and construct the general solution.     Investigate Initial Conditions   Solve the initial value problem corresponding to each set of initial conditions.      Compare   Describe the long-term behavior of each solution. Explain why solutions to the same differential equation can exhibit different behaviors.     Generalize   Suppose the initial conditions are   Determine a relationship between and that guarantees that the solution approaches zero as .    "
},
{
  "id": "SO1-extension-2",
  "level": "2",
  "url": "worksheet-SO1.html#SO1-extension-2",
  "type": "Worksheet Exercise",
  "number": "4.1.9",
  "title": "Extension: Higher-Order Differential Equations.",
  "body": " Extension: Higher-Order Differential Equations   Distinct and Repeated Real Roots   Determine the general solution to   Explain how the multiplicities of the characteristic roots determine the form of your solution.     Repeated Complex Roots   Determine the general solution to   How many linearly independent real-valued solutions are required?     Construct a Solution Family   Suppose a fifth-order linear homogeneous differential equation has characteristic roots   Construct its general solution.     Generalize   Explain how the order of a linear homogeneous differential equation is related to the number of linearly independent functions required in its general solution.    "
},
{
  "id": "SO1-extension-3",
  "level": "2",
  "url": "worksheet-SO1.html#SO1-extension-3",
  "type": "Worksheet Exercise",
  "number": "4.1.10",
  "title": "Extension: Reverse Engineering Differential Equations.",
  "body": " Extension: Reverse Engineering Differential Equations   Throughout our investigations, we have constructed solution families from differential equations. We now reverse that process.    Distinct Real Roots   Construct a second-order linear homogeneous constant-coefficient differential equation whose general solution is      Repeated Roots   Construct a third-order linear homogeneous constant-coefficient differential equation whose general solution is      Complex Roots   Construct a second-order linear homogeneous constant-coefficient differential equation whose general solution is      Create and Exchange   Construct a solution family involving at least one repeated characteristic root and one pair of complex characteristic roots.  Exchange your solution family with another group and construct the corresponding differential equations.     Reflect   Is the differential equation determined uniquely by its general solution family? Explain.    "
},
{
  "id": "worksheet-SO2",
  "level": "1",
  "url": "worksheet-SO2.html",
  "type": "Worksheet",
  "number": "4.2",
  "title": "SO2: Linear Nonhomogeneous Differential Equations",
  "body": " SO2: Linear Nonhomogeneous Differential Equations      I can solve linear, nonhomogeneous differential equations of any order.     In SO1, we investigated how the characteristic roots of a linear homogeneous differential equation determine the structure and behavior of its solution family.  We now investigate how the introduction of a nonzero forcing term changes that solution family.  Throughout these investigations, we restrict our attention to linear differential equations with constant coefficients.  Our guiding question is: How does the presence of a forcing term change the structure and behavior of the solution family of a linear differential equation?         What Changes When Forcing Is Introduced?   Consider the differential equations     Recall   Determine the general solution to Equation A.  Does any member of this solution family satisfy Equation B?     Investigate   Determine a constant function satisfying Equation B.  What happens when you add this function to a solution of Equation A?     Compare   Determine which of the following functions satisfy Equation B.   What do the solutions have in common?     Generalize   Suppose is a linear nonhomogeneous differential equation and is one particular solution.  Explain why the difference between any solution and must satisfy the associated homogeneous equation.           Why Undetermined Coefficients Works   Consider the differential equation   Our immediate goal is not to determine the general solution, but to find one particular solution.    Predict   Which of the following families appears most promising for finding a particular solution?   Justify your prediction using the behavior of these functions under differentiation.     Investigate   Distribute the three candidates among your group members.  Substitute each candidate into the differential equation and determine whether values of its coefficients can be found that make the equation true for every .     Explain   Why is it not sufficient to find coefficients that make the equation true at only one value of ?  Why does comparing coefficients allow us to determine a particular solution?     Generalize   Explain how selecting an appropriate family of candidate functions transforms a differential equation into an algebraic problem.           How Does the Forcing Term Suggest a Candidate?   Investigate Differentiation   Distribute the following functions among your group members.   Differentiate your assigned function three times. Identify the types of functions appearing in the original function and its derivatives.     Construct Candidates   Based on your observations, propose an initial particular-solution candidate for each forcing term.  Do not yet account for overlap with homogeneous solutions.    Forcing term  Initial candidate                               Discuss   Why should a candidate for a sinusoidal forcing term generally contain both a sine function and a cosine function?  Why should a polynomial candidate generally contain all lower-degree terms?     Generalize   Identify the common property of these candidate families that makes them useful for the method of undetermined coefficients.           When an Ordinary Candidate Fails   Consider the family of differential equations where is a constant.    Predict   Determine the associated homogeneous solution.  For which values of might the candidate fail?     Investigate   Distribute the values among your group members.  For your assigned value, substitute into the differential equation and attempt to determine .     Explain the Failure   Substitute the general candidate into the differential equation.  Explain the relationship between the resulting expression and the characteristic polynomial.     Modify the Candidate   For each value of for which the original candidate fails, investigate the modified candidate   Determine the corresponding particular solutions.     Generalize   Explain why the difficulty arises from the relationship between the forcing term and the homogeneous solution family, rather than from the forcing term alone.           Decomposing Complicated Forcing Terms   Consider the differential equation     Plan   Determine the associated homogeneous solution.  Identify the different types of forcing terms and propose an appropriate particular-solution candidate for each.     Investigate Collaboratively   Divide your group into three teams. Each team should determine a particular solution to one of the following equations.   Explain any modifications required by overlap with the homogeneous solution family.     Combine   Combine your results to construct a particular solution to the original differential equation.  Determine its general solution.     Justify   Explain why adding the three particular solutions produces a particular solution to the original equation.  Why is it unnecessary to multiply every candidate by when only one forcing term overlaps with the homogeneous solution?           Separating Initial Conditions from Forcing   Consider the initial value problem     Solve the Complete Problem   Determine the homogeneous and particular solutions.  Apply the initial conditions to the complete solution to determine the arbitrary constants.     Investigate an Alternative Decomposition   Divide your group into two teams.  Team A should solve   Team B should solve      Compare   Add the solutions obtained by Teams A and B. Compare the result with the solution obtained in the first task.     Interpret   Which component describes the influence of the initial conditions? Which describes the influence of the forcing term?  Describe the long-term behavior of each component.           When Forcing Changes the Nature of a Solution   Consider the initial value problems both with zero initial conditions.  Their respective solutions are     Compare the Forcing Terms   Determine the characteristic roots shared by both equations.  Explain why the second equation requires a modification to its ordinary particular-solution candidate while the first does not.     Compare Solution Behavior   Determine whether each solution remains bounded as .  Identify functions that bound the oscillations of each solution.     Interpret   Both forcing functions are bounded. Why does this not guarantee that both solutions are bounded?  Explain the relationship between the characteristic roots, overlap, and resonance.           Collective Synthesis   Connect the Ideas   Construct a diagram connecting the following concepts.   Associated homogeneous equation    Characteristic roots    Forcing term    Particular-solution candidate    Overlap and root multiplicity    Undetermined coefficients    Superposition    General solution     Explain the mathematical relationships represented by the connections in your diagram.     Evaluate a Claim   A student claims that the forcing term completely determines the form of the particular-solution candidate.  Evaluate this claim using examples from today's investigations.     Look Ahead   Consider the initial value problem   Without solving the problem, describe how you would approach it using undetermined coefficients.  Recall our work with Laplace transforms in FO3. What might be advantageous about transforming this entire initial value problem into an algebraic equation?           Extension: Higher-Order Nonhomogeneous Equations   Consider the differential equation     Determine the Homogeneous Solution   Determine the characteristic polynomial, its roots, and the associated homogeneous solution.     Plan the Particular Solution   Identify the characteristic root corresponding to each forcing term.  Construct an appropriate candidate for each component of the particular solution.     Determine the Coefficients   Substitute your candidates into the appropriate differential equations and determine their coefficients.     Combine and Generalize   Construct the general solution.  Which aspects of the solution method depend on the order of the differential equation? Which aspects do not?           Extension: When Multiplication by x Is Not Enough   Consider the differential equation     Identify the Overlap   Determine the associated homogeneous solution.  Explain why neither nor can produce a particular solution.     Modify the Candidate   Propose an appropriate modified candidate and determine the coefficient required to obtain a particular solution.  Construct the general solution.     Explain the Modification   Let denote differentiation. Show that   Use this relationship to explain why   What does this tell you about the required form of ?     Generalize   Suppose a constant-coefficient differential equation has characteristic polynomial   Propose appropriate candidates for particular solutions when the forcing term is each of the following.            Extension: Computational Practice   For each differential equation, determine the general solution. Identify any required modification to the ordinary particular-solution candidate before computing its coefficients.    Polynomial Forcing         Exponential Forcing         Sinusoidal Forcing               Extension: Reverse Engineering and Limitations   Construct a Forcing Term   Determine the forcing function for which is the general solution to      Construct a Differential Equation   Construct a second-order linear nonhomogeneous constant-coefficient differential equation whose general solution is      Construct an Example of Overlap   Construct a linear nonhomogeneous differential equation for which the ordinary particular-solution candidate must be multiplied by .  Exchange your equation with another group and determine its general solution.     Investigate the Limitations   Consider the forcing functions   Differentiate each function several times.  Explain why the method of undetermined coefficients is naturally suited to the first forcing function but not to the other two.     Reflect   Does the failure of a particular solution method imply that a differential equation has no solution? Explain.      "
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
  "title": "What Changes When Forcing Is Introduced?",
  "body": " What Changes When Forcing Is Introduced?   Consider the differential equations     Recall   Determine the general solution to Equation A.  Does any member of this solution family satisfy Equation B?     Investigate   Determine a constant function satisfying Equation B.  What happens when you add this function to a solution of Equation A?     Compare   Determine which of the following functions satisfy Equation B.   What do the solutions have in common?     Generalize   Suppose is a linear nonhomogeneous differential equation and is one particular solution.  Explain why the difference between any solution and must satisfy the associated homogeneous equation.    "
},
{
  "id": "SO2-investigation-2",
  "level": "2",
  "url": "worksheet-SO2.html#SO2-investigation-2",
  "type": "Worksheet Exercise",
  "number": "4.2.2",
  "title": "Why Undetermined Coefficients Works.",
  "body": " Why Undetermined Coefficients Works   Consider the differential equation   Our immediate goal is not to determine the general solution, but to find one particular solution.    Predict   Which of the following families appears most promising for finding a particular solution?   Justify your prediction using the behavior of these functions under differentiation.     Investigate   Distribute the three candidates among your group members.  Substitute each candidate into the differential equation and determine whether values of its coefficients can be found that make the equation true for every .     Explain   Why is it not sufficient to find coefficients that make the equation true at only one value of ?  Why does comparing coefficients allow us to determine a particular solution?     Generalize   Explain how selecting an appropriate family of candidate functions transforms a differential equation into an algebraic problem.    "
},
{
  "id": "SO2-investigation-3",
  "level": "2",
  "url": "worksheet-SO2.html#SO2-investigation-3",
  "type": "Worksheet Exercise",
  "number": "4.2.3",
  "title": "How Does the Forcing Term Suggest a Candidate?",
  "body": " How Does the Forcing Term Suggest a Candidate?   Investigate Differentiation   Distribute the following functions among your group members.   Differentiate your assigned function three times. Identify the types of functions appearing in the original function and its derivatives.     Construct Candidates   Based on your observations, propose an initial particular-solution candidate for each forcing term.  Do not yet account for overlap with homogeneous solutions.    Forcing term  Initial candidate                               Discuss   Why should a candidate for a sinusoidal forcing term generally contain both a sine function and a cosine function?  Why should a polynomial candidate generally contain all lower-degree terms?     Generalize   Identify the common property of these candidate families that makes them useful for the method of undetermined coefficients.    "
},
{
  "id": "SO2-investigation-4",
  "level": "2",
  "url": "worksheet-SO2.html#SO2-investigation-4",
  "type": "Worksheet Exercise",
  "number": "4.2.4",
  "title": "When an Ordinary Candidate Fails.",
  "body": " When an Ordinary Candidate Fails   Consider the family of differential equations where is a constant.    Predict   Determine the associated homogeneous solution.  For which values of might the candidate fail?     Investigate   Distribute the values among your group members.  For your assigned value, substitute into the differential equation and attempt to determine .     Explain the Failure   Substitute the general candidate into the differential equation.  Explain the relationship between the resulting expression and the characteristic polynomial.     Modify the Candidate   For each value of for which the original candidate fails, investigate the modified candidate   Determine the corresponding particular solutions.     Generalize   Explain why the difficulty arises from the relationship between the forcing term and the homogeneous solution family, rather than from the forcing term alone.    "
},
{
  "id": "SO2-investigation-5",
  "level": "2",
  "url": "worksheet-SO2.html#SO2-investigation-5",
  "type": "Worksheet Exercise",
  "number": "4.2.5",
  "title": "Decomposing Complicated Forcing Terms.",
  "body": " Decomposing Complicated Forcing Terms   Consider the differential equation     Plan   Determine the associated homogeneous solution.  Identify the different types of forcing terms and propose an appropriate particular-solution candidate for each.     Investigate Collaboratively   Divide your group into three teams. Each team should determine a particular solution to one of the following equations.   Explain any modifications required by overlap with the homogeneous solution family.     Combine   Combine your results to construct a particular solution to the original differential equation.  Determine its general solution.     Justify   Explain why adding the three particular solutions produces a particular solution to the original equation.  Why is it unnecessary to multiply every candidate by when only one forcing term overlaps with the homogeneous solution?    "
},
{
  "id": "SO2-investigation-6",
  "level": "2",
  "url": "worksheet-SO2.html#SO2-investigation-6",
  "type": "Worksheet Exercise",
  "number": "4.2.6",
  "title": "Separating Initial Conditions from Forcing.",
  "body": " Separating Initial Conditions from Forcing   Consider the initial value problem     Solve the Complete Problem   Determine the homogeneous and particular solutions.  Apply the initial conditions to the complete solution to determine the arbitrary constants.     Investigate an Alternative Decomposition   Divide your group into two teams.  Team A should solve   Team B should solve      Compare   Add the solutions obtained by Teams A and B. Compare the result with the solution obtained in the first task.     Interpret   Which component describes the influence of the initial conditions? Which describes the influence of the forcing term?  Describe the long-term behavior of each component.    "
},
{
  "id": "SO2-investigation-7",
  "level": "2",
  "url": "worksheet-SO2.html#SO2-investigation-7",
  "type": "Worksheet Exercise",
  "number": "4.2.7",
  "title": "When Forcing Changes the Nature of a Solution.",
  "body": " When Forcing Changes the Nature of a Solution   Consider the initial value problems both with zero initial conditions.  Their respective solutions are     Compare the Forcing Terms   Determine the characteristic roots shared by both equations.  Explain why the second equation requires a modification to its ordinary particular-solution candidate while the first does not.     Compare Solution Behavior   Determine whether each solution remains bounded as .  Identify functions that bound the oscillations of each solution.     Interpret   Both forcing functions are bounded. Why does this not guarantee that both solutions are bounded?  Explain the relationship between the characteristic roots, overlap, and resonance.    "
},
{
  "id": "SO2-synthesis",
  "level": "2",
  "url": "worksheet-SO2.html#SO2-synthesis",
  "type": "Worksheet Exercise",
  "number": "4.2.8",
  "title": "Collective Synthesis.",
  "body": " Collective Synthesis   Connect the Ideas   Construct a diagram connecting the following concepts.   Associated homogeneous equation    Characteristic roots    Forcing term    Particular-solution candidate    Overlap and root multiplicity    Undetermined coefficients    Superposition    General solution     Explain the mathematical relationships represented by the connections in your diagram.     Evaluate a Claim   A student claims that the forcing term completely determines the form of the particular-solution candidate.  Evaluate this claim using examples from today's investigations.     Look Ahead   Consider the initial value problem   Without solving the problem, describe how you would approach it using undetermined coefficients.  Recall our work with Laplace transforms in FO3. What might be advantageous about transforming this entire initial value problem into an algebraic equation?    "
},
{
  "id": "SO2-extension-1",
  "level": "2",
  "url": "worksheet-SO2.html#SO2-extension-1",
  "type": "Worksheet Exercise",
  "number": "4.2.9",
  "title": "Extension: Higher-Order Nonhomogeneous Equations.",
  "body": " Extension: Higher-Order Nonhomogeneous Equations   Consider the differential equation     Determine the Homogeneous Solution   Determine the characteristic polynomial, its roots, and the associated homogeneous solution.     Plan the Particular Solution   Identify the characteristic root corresponding to each forcing term.  Construct an appropriate candidate for each component of the particular solution.     Determine the Coefficients   Substitute your candidates into the appropriate differential equations and determine their coefficients.     Combine and Generalize   Construct the general solution.  Which aspects of the solution method depend on the order of the differential equation? Which aspects do not?    "
},
{
  "id": "SO2-extension-2",
  "level": "2",
  "url": "worksheet-SO2.html#SO2-extension-2",
  "type": "Worksheet Exercise",
  "number": "4.2.10",
  "title": "Extension: When Multiplication by x Is Not Enough.",
  "body": " Extension: When Multiplication by x Is Not Enough   Consider the differential equation     Identify the Overlap   Determine the associated homogeneous solution.  Explain why neither nor can produce a particular solution.     Modify the Candidate   Propose an appropriate modified candidate and determine the coefficient required to obtain a particular solution.  Construct the general solution.     Explain the Modification   Let denote differentiation. Show that   Use this relationship to explain why   What does this tell you about the required form of ?     Generalize   Suppose a constant-coefficient differential equation has characteristic polynomial   Propose appropriate candidates for particular solutions when the forcing term is each of the following.     "
},
{
  "id": "SO2-extension-3",
  "level": "2",
  "url": "worksheet-SO2.html#SO2-extension-3",
  "type": "Worksheet Exercise",
  "number": "4.2.11",
  "title": "Extension: Computational Practice.",
  "body": " Extension: Computational Practice   For each differential equation, determine the general solution. Identify any required modification to the ordinary particular-solution candidate before computing its coefficients.    Polynomial Forcing         Exponential Forcing         Sinusoidal Forcing        "
},
{
  "id": "SO2-extension-4",
  "level": "2",
  "url": "worksheet-SO2.html#SO2-extension-4",
  "type": "Worksheet Exercise",
  "number": "4.2.12",
  "title": "Extension: Reverse Engineering and Limitations.",
  "body": " Extension: Reverse Engineering and Limitations   Construct a Forcing Term   Determine the forcing function for which is the general solution to      Construct a Differential Equation   Construct a second-order linear nonhomogeneous constant-coefficient differential equation whose general solution is      Construct an Example of Overlap   Construct a linear nonhomogeneous differential equation for which the ordinary particular-solution candidate must be multiplied by .  Exchange your equation with another group and determine its general solution.     Investigate the Limitations   Consider the forcing functions   Differentiate each function several times.  Explain why the method of undetermined coefficients is naturally suited to the first forcing function but not to the other two.     Reflect   Does the failure of a particular solution method imply that a differential equation has no solution? Explain.    "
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
  "body": " SD1: Matrix Essentials     I can use matrix algebra to compute linear combinations, products of matrices, and determinants of matrices, as well as determine when these are not possible.      In the previous two modules, we have primarily concerned ourselves with differential equations involving a single dependent variable. However, there are many situations in which we are interested in the behavior of several quantities whose rates of change depend on one another. To describe the behavior of such quantities, we will need to consider systems of differential equations.  In fact, the differential equations that we considered in Module SO can themselves be expressed as systems of first-order differential equations. For example, consider the second-order differential equation Suppose that we introduce two new dependent variables, and . Notice that As a result, our second-order differential equation can be expressed as the system of first-order differential equations We can organize the coefficients of the dependent variables into an array of numbers: This array is an example of a matrix. As we will see throughout this module, matrices provide us with a convenient way of representing systems of differential equations and a means of determining their solutions.  Before we begin our study of systems of differential equations, we will develop some of the mathematical tools necessary to work with matrices.    Matrices   Matrix  matrix (definition)  matrix (square)   A matrix is a rectangular array of entries of the form where represents the number of rows in the matrix and represents the number of columns in the matrix. We refer to such a matrix as an matrix.  The entry represents the entry located in the th row and the th column of the matrix.  If , i.e. the number of rows and columns are the same, then we say that the matrix is a square matrix .      An example of a matrix is given by Notice that , since is located in the second row and third column of the matrix. Similarly, and .     Column Vector  vector (column)   An matrix, i.e. a matrix consisting of a single column, is called a column vector . We will typically denote such a vector by If the entries of are real numbers, then we say that .  Similarly, a matrix is called a row vector .     Throughout this module, we will frequently use column vectors to organize the dependent variables in a system of differential equations. For example, if we are interested in the behavior of two quantities, and , then we can represent these quantities by the vector Rather than considering each quantity separately, we can consider the behavior of the vector .    Zero Matrix  matrix (zero)   An matrix whose entries are all zero is called a zero matrix . We will denote the zero matrix by when its dimensions are understood.  Similarly, a column vector whose entries are all zero is called the zero vector and is denoted by .     Identity Matrix  matrix (identity)   A special, particularly useful matrix is called the identity matrix . The identity matrix, denoted , is the matrix with 1s along the main diagonal and 0s everywhere else:   We will most frequently use , the identity matrix: We will often drop the subscript and simply refer to the identity matrix as when its dimensions are understood.      Matrix Algebra  Much like we can perform arithmetic operations on numbers, we can perform arithmetic operations on matrices. However, unlike arithmetic operations on real numbers, the dimensions of the matrices involved will determine whether certain operations are possible.   Adding\/Subtracting Matrices  Let and be two matrices. We define their sum\/difference to be That is, we add or subtract the corresponding entries of the two matrices.  Two matrices can be added or subtracted only if they have the same dimensions. The resulting matrix has the same dimensions as the original two matrices.     Let and Since both matrices are matrices, we can compute their sum: Similarly, their difference is given by       Suppose that and Notice that both matrices contain six entries. However, since is a matrix and is a matrix, neither nor is defined.     Scalar Multiplication of Matrices  Any matrix can be multiplied by a scalar value by multiplying each entry by the scalar: Notice that scalar multiplication does not change the dimensions of the matrix.     For matrix and scalar , we have      Linear Combination  linear combination   Let be matrices of the same dimensions and let be scalars. An expression of the form is called a linear combination of the matrices .      Suppose that To compute the linear combination , we first perform the scalar multiplications and then subtract the resulting matrices:       Since column vectors are matrices, we can also form linear combinations of vectors. For example, let Then      Recall that when solving linear homogeneous differential equations in Module SO, we expressed the general solution as a linear combination of solutions to the differential equation: When we begin solving systems of linear homogeneous differential equations, we will similarly express our general solutions as linear combinations of vector-valued solutions: Thus, the notion of a linear combination will continue to play an important role in our study of differential equations.     Matrix Multiplication  Unlike addition and subtraction of matrices, multiplication of matrices is not performed by multiplying corresponding entries. To understand how we multiply two matrices, we will first consider how we multiply a matrix and a column vector.   Multiplication of a Matrix and a Vector  Let be an matrix and let be an column vector. We define their product to be the column vector That is, each entry of the resulting vector is obtained by taking the dot product of a row of and the vector .  The number of columns of must be equal to the number of entries in for the product to be defined.     Let Then       Let Since is a matrix and is a matrix, their product is a matrix: Notice that the product of a matrix and a vector does not necessarily result in a vector with the same number of entries as the original vector.     There is another way in which we can interpret the product of a matrix and a column vector. Suppose that Then That is, the product can be interpreted as a linear combination of the columns of , where the coefficients of the linear combination are the entries of .     Suppose that Consider the vectors Multiplying each of these vectors by gives and Notice that is the first column of and is the second column of .  Now consider an arbitrary vector Then Thus, if we know how acts on the vectors and , then we know how acts on any vector in .     Geometrically, we can think of a matrix as transforming a vector into another vector. Such a transformation may change the magnitude of a vector, the direction of a vector, or both. It may also transform a nonzero vector into the zero vector.   The geometric interpretation of matrix-vector multiplication.       \\vec{v}    A\\vec{v}            As we will see in the next section, we will be particularly interested in nonzero vectors whose images under multiplication by a matrix are scalar multiples of the original vectors.    Multiplication of Two Matrices  Let be an matrix and be an matrix. We define their product to be the matrix given by In particular, the entry in the th row and th column of is given by That is, the entry is obtained by taking the dot product of the th row of and the th column of .  Notice that the number of columns of must be equal to the number of rows of . The resulting matrix has the same number of rows as and the same number of columns as :     We can also think of the product of two matrices in terms of matrix-vector multiplication. Suppose that the columns of are given by the vectors . Then and Thus, multiplying by on the left is equivalent to multiplying each of the columns of by .     If (which is a matrix) and (which is a matrix), then their product is the matrix   Since the number of columns of is equal to the number of rows of , we can also compute the product . However, the resulting matrix will be a matrix: Notice that not only are the products and different matrices, but they also have different dimensions.      Let and Then Since and are both matrices, we can compute as well: Notice that even though and have the same dimensions, .      Let Since is a matrix and is a matrix, the product is defined: However, the product is not defined, since the number of columns of is not equal to the number of rows of .     Matrix multiplication is, in general, not commutative. That is, even when both and are defined, they need not be equal.  When considering the products and , there are several possibilities:   Neither product is defined.    One product is defined while the other is not.    Both products are defined but have different dimensions.    Both products are defined and have the same dimensions but are not equal.    Both products are defined and are equal.       Properties of Matrix Multiplication  Although matrix multiplication is not, in general, commutative, it does satisfy several familiar properties of multiplication. Assuming that the matrices involved have appropriate dimensions, we have the following:   Matrix multiplication is associative:     Matrix multiplication distributes over matrix addition:     If is a scalar, then     If is an matrix, then         To understand why the identity matrix is referred to as the identity matrix, consider an arbitrary matrix Then Similarly, Thus, the identity matrix plays a role in matrix multiplication similar to that of the number 1 in multiplication of real numbers.     The associative property of matrix multiplication also has a geometric interpretation. Suppose that we first transform a vector by multiplying it by and then transform the resulting vector by multiplying it by . The resulting vector is given by Thus, the product represents the transformation obtained by first applying and then applying .  From this perspective, it is perhaps less surprising that matrix multiplication is not, in general, commutative. Performing two transformations in a different order may result in a different transformation.     Let us return to the system of differential equations that we considered at the beginning of this section: If we let then we can represent the rates of change of the two dependent variables by the vector Notice that If we let then our system of differential equations can be expressed as   Notice that the matrix transforms the vector of dependent variables into the vector of their rates of change. For example, suppose that at some time we have Then That is, at this particular time, is increasing at a rate of 2 units per unit of time, while is decreasing at a rate of 8 units per unit of time.  Much like a first-order differential equation provides us with information about the rate of change of a single dependent variable, a system of first-order differential equations provides us with information about the rates of change of several dependent variables.      Determinants  In the previous subsection, we saw that we can interpret multiplication by a matrix as a transformation of vectors. In addition to transforming individual vectors, a square matrix can transform regions in space. We will now introduce a quantity which describes how a matrix transforms such regions.   Determinant  determinant   The determinant of a square matrix , denoted by , is a scalar value associated with the transformation described by .  Geometrically, the absolute value of the determinant of a real matrix describes the factor by which the matrix scales area, volume, or their higher-dimensional analogues. If the determinant is nonzero, its sign indicates whether the transformation preserves or reverses orientation.  The determinant is only defined for (square) matrices.  The determinant of a matrix is given by   The determinant of a matrix is given by       Let Then and   Geometrically, scales area by a factor of 26 and preserves orientation, while scales volume by a factor of 4 and reverses orientation.      Suppose that Since is a matrix, it is not a square matrix. Thus, is not defined.      To understand the geometric interpretation of the determinant, consider the matrix Suppose that we consider the unit square in whose vertices are given by Multiplying each of these vectors by gives the vectors respectively.  Thus, multiplication by transforms the unit square into a parallelogram. The determinant of is given by Since the area of the original square is 1, the area of the resulting parallelogram is 3.   Multiplication by transforms the unit square into a parallelogram whose area is three times the area of the original square.               A            Area = 1  Area = 3              Further, any region in having area is transformed by into a region having area .      Now consider the matrix Multiplying the vectors corresponding to the vertices of the unit square by gives respectively.  Notice that all four of the resulting vectors lie along the same line. Rather than transforming the unit square into a parallelogram, the matrix transforms the unit square into a line segment.  The determinant of is given by This is consistent with our geometric interpretation of the determinant, since the resulting line segment has zero area.   Multiplication by transforms the unit square into a line segment. The resulting region has zero area.               B            Area = 1  Area = 0                  In fact, consider what happens when we multiply an arbitrary vector by : Regardless of the values of and , the resulting vector lies along the line whose equation is . Thus, multiplication by collapses the entire plane onto a line.     Singular and Nonsingular Matrices  matrix (singular)  matrix (nonsingular)   A square matrix is said to be singular if If , then the matrix is said to be nonsingular .     In the preceding examples, we saw that multiplication by a singular matrix may transform a two-dimensional region into a one-dimensional region. In particular, distinct vectors may be transformed into the same vector.  Consider again the singular matrix Notice that That is, multiplication by transforms a nonzero vector into the zero vector.  This is not a coincidence. The existence of a nonzero vector which is transformed into the zero vector is closely related to whether or not a matrix is singular.    Determinants and Nonzero Solutions   Let be an matrix. The following statements are equivalent:    .     is singular.    There exists a nonzero vector such that .     Equivalently, if , then the only solution to is .      Consider the matrices We would like to determine whether there are nonzero vectors which are transformed into the zero vector by either of these matrices.  For the matrix , we have Since , we know by that the only solution to is .  To see this algebraically, notice that gives us the system of equations Solving this system gives .  For the matrix , we have Thus, we know that there is at least one nonzero vector such that . To determine such a vector, we consider This gives us the system of equations Notice that the first equation is simply twice the second equation. Thus, we only need to satisfy the equation If we let , then the solutions are given by Thus, there are infinitely many vectors which are transformed into the zero vector by , including infinitely many nonzero vectors.     Although we can interpret the determinant geometrically, its primary use throughout the remainder of this module will be algebraic. In particular, we will frequently use the determinant to determine whether there are nonzero solutions to equations involving matrices and vectors.  The relationship described in will be particularly important when we begin our discussion of eigenvalues and eigenvectors in the next section.    "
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
  "body": " Matrix  matrix (definition)  matrix (square)   A matrix is a rectangular array of entries of the form where represents the number of rows in the matrix and represents the number of columns in the matrix. We refer to such a matrix as an matrix.  The entry represents the entry located in the th row and the th column of the matrix.  If , i.e. the number of rows and columns are the same, then we say that the matrix is a square matrix .   "
},
{
  "id": "sec-matrices-3",
  "level": "2",
  "url": "sd1.html#sec-matrices-3",
  "type": "Example",
  "number": "5.1.2",
  "title": "",
  "body": "  An example of a matrix is given by Notice that , since is located in the second row and third column of the matrix. Similarly, and .   "
},
{
  "id": "def-column-vector",
  "level": "2",
  "url": "sd1.html#def-column-vector",
  "type": "Definition",
  "number": "5.1.3",
  "title": "Column Vector.",
  "body": " Column Vector  vector (column)   An matrix, i.e. a matrix consisting of a single column, is called a column vector . We will typically denote such a vector by If the entries of are real numbers, then we say that .  Similarly, a matrix is called a row vector .   "
},
{
  "id": "sec-matrices-5",
  "level": "2",
  "url": "sd1.html#sec-matrices-5",
  "type": "Remark",
  "number": "5.1.4",
  "title": "",
  "body": " Throughout this module, we will frequently use column vectors to organize the dependent variables in a system of differential equations. For example, if we are interested in the behavior of two quantities, and , then we can represent these quantities by the vector Rather than considering each quantity separately, we can consider the behavior of the vector .  "
},
{
  "id": "def-zero-matrix",
  "level": "2",
  "url": "sd1.html#def-zero-matrix",
  "type": "Definition",
  "number": "5.1.5",
  "title": "Zero Matrix.",
  "body": " Zero Matrix  matrix (zero)   An matrix whose entries are all zero is called a zero matrix . We will denote the zero matrix by when its dimensions are understood.  Similarly, a column vector whose entries are all zero is called the zero vector and is denoted by .   "
},
{
  "id": "def-identity-matrix",
  "level": "2",
  "url": "sd1.html#def-identity-matrix",
  "type": "Definition",
  "number": "5.1.6",
  "title": "Identity Matrix.",
  "body": " Identity Matrix  matrix (identity)   A special, particularly useful matrix is called the identity matrix . The identity matrix, denoted , is the matrix with 1s along the main diagonal and 0s everywhere else:   We will most frequently use , the identity matrix: We will often drop the subscript and simply refer to the identity matrix as when its dimensions are understood.   "
},
{
  "id": "sec-matrix-algebra-4",
  "level": "2",
  "url": "sd1.html#sec-matrix-algebra-4",
  "type": "Example",
  "number": "5.1.7",
  "title": "",
  "body": "  Let and Since both matrices are matrices, we can compute their sum: Similarly, their difference is given by    "
},
{
  "id": "sec-matrix-algebra-5",
  "level": "2",
  "url": "sd1.html#sec-matrix-algebra-5",
  "type": "Example",
  "number": "5.1.8",
  "title": "",
  "body": "  Suppose that and Notice that both matrices contain six entries. However, since is a matrix and is a matrix, neither nor is defined.   "
},
{
  "id": "sec-matrix-algebra-7",
  "level": "2",
  "url": "sd1.html#sec-matrix-algebra-7",
  "type": "Example",
  "number": "5.1.9",
  "title": "",
  "body": "  For matrix and scalar , we have    "
},
{
  "id": "def-matrix-linear-combination",
  "level": "2",
  "url": "sd1.html#def-matrix-linear-combination",
  "type": "Definition",
  "number": "5.1.10",
  "title": "Linear Combination.",
  "body": " Linear Combination  linear combination   Let be matrices of the same dimensions and let be scalars. An expression of the form is called a linear combination of the matrices .   "
},
{
  "id": "sec-matrix-algebra-9",
  "level": "2",
  "url": "sd1.html#sec-matrix-algebra-9",
  "type": "Example",
  "number": "5.1.11",
  "title": "",
  "body": "  Suppose that To compute the linear combination , we first perform the scalar multiplications and then subtract the resulting matrices:    "
},
{
  "id": "sec-matrix-algebra-10",
  "level": "2",
  "url": "sd1.html#sec-matrix-algebra-10",
  "type": "Example",
  "number": "5.1.12",
  "title": "",
  "body": "  Since column vectors are matrices, we can also form linear combinations of vectors. For example, let Then    "
},
{
  "id": "sec-matrix-algebra-11",
  "level": "2",
  "url": "sd1.html#sec-matrix-algebra-11",
  "type": "Remark",
  "number": "5.1.13",
  "title": "",
  "body": " Recall that when solving linear homogeneous differential equations in Module SO, we expressed the general solution as a linear combination of solutions to the differential equation: When we begin solving systems of linear homogeneous differential equations, we will similarly express our general solutions as linear combinations of vector-valued solutions: Thus, the notion of a linear combination will continue to play an important role in our study of differential equations.  "
},
{
  "id": "sec-matrix-multiplication-4",
  "level": "2",
  "url": "sd1.html#sec-matrix-multiplication-4",
  "type": "Example",
  "number": "5.1.14",
  "title": "",
  "body": "  Let Then    "
},
{
  "id": "sec-matrix-multiplication-5",
  "level": "2",
  "url": "sd1.html#sec-matrix-multiplication-5",
  "type": "Example",
  "number": "5.1.15",
  "title": "",
  "body": "  Let Since is a matrix and is a matrix, their product is a matrix: Notice that the product of a matrix and a vector does not necessarily result in a vector with the same number of entries as the original vector.   "
},
{
  "id": "sec-matrix-multiplication-6",
  "level": "2",
  "url": "sd1.html#sec-matrix-multiplication-6",
  "type": "Remark",
  "number": "5.1.16",
  "title": "",
  "body": " There is another way in which we can interpret the product of a matrix and a column vector. Suppose that Then That is, the product can be interpreted as a linear combination of the columns of , where the coefficients of the linear combination are the entries of .  "
},
{
  "id": "sec-matrix-multiplication-7",
  "level": "2",
  "url": "sd1.html#sec-matrix-multiplication-7",
  "type": "Example",
  "number": "5.1.17",
  "title": "",
  "body": "  Suppose that Consider the vectors Multiplying each of these vectors by gives and Notice that is the first column of and is the second column of .  Now consider an arbitrary vector Then Thus, if we know how acts on the vectors and , then we know how acts on any vector in .   "
},
{
  "id": "sec-matrix-multiplication-8",
  "level": "2",
  "url": "sd1.html#sec-matrix-multiplication-8",
  "type": "Remark",
  "number": "5.1.18",
  "title": "",
  "body": " Geometrically, we can think of a matrix as transforming a vector into another vector. Such a transformation may change the magnitude of a vector, the direction of a vector, or both. It may also transform a nonzero vector into the zero vector.   The geometric interpretation of matrix-vector multiplication.       \\vec{v}    A\\vec{v}            As we will see in the next section, we will be particularly interested in nonzero vectors whose images under multiplication by a matrix are scalar multiples of the original vectors.  "
},
{
  "id": "sec-matrix-multiplication-10",
  "level": "2",
  "url": "sd1.html#sec-matrix-multiplication-10",
  "type": "Remark",
  "number": "5.1.20",
  "title": "",
  "body": " We can also think of the product of two matrices in terms of matrix-vector multiplication. Suppose that the columns of are given by the vectors . Then and Thus, multiplying by on the left is equivalent to multiplying each of the columns of by .  "
},
{
  "id": "sec-matrix-multiplication-11",
  "level": "2",
  "url": "sd1.html#sec-matrix-multiplication-11",
  "type": "Example",
  "number": "5.1.21",
  "title": "",
  "body": "  If (which is a matrix) and (which is a matrix), then their product is the matrix   Since the number of columns of is equal to the number of rows of , we can also compute the product . However, the resulting matrix will be a matrix: Notice that not only are the products and different matrices, but they also have different dimensions.   "
},
{
  "id": "sec-matrix-multiplication-12",
  "level": "2",
  "url": "sd1.html#sec-matrix-multiplication-12",
  "type": "Example",
  "number": "5.1.22",
  "title": "",
  "body": "  Let and Then Since and are both matrices, we can compute as well: Notice that even though and have the same dimensions, .   "
},
{
  "id": "sec-matrix-multiplication-13",
  "level": "2",
  "url": "sd1.html#sec-matrix-multiplication-13",
  "type": "Example",
  "number": "5.1.23",
  "title": "",
  "body": "  Let Since is a matrix and is a matrix, the product is defined: However, the product is not defined, since the number of columns of is not equal to the number of rows of .   "
},
{
  "id": "sec-matrix-multiplication-14",
  "level": "2",
  "url": "sd1.html#sec-matrix-multiplication-14",
  "type": "Note",
  "number": "5.1.24",
  "title": "",
  "body": " Matrix multiplication is, in general, not commutative. That is, even when both and are defined, they need not be equal.  When considering the products and , there are several possibilities:   Neither product is defined.    One product is defined while the other is not.    Both products are defined but have different dimensions.    Both products are defined and have the same dimensions but are not equal.    Both products are defined and are equal.     "
},
{
  "id": "sec-matrix-multiplication-16",
  "level": "2",
  "url": "sd1.html#sec-matrix-multiplication-16",
  "type": "Example",
  "number": "5.1.25",
  "title": "",
  "body": "  To understand why the identity matrix is referred to as the identity matrix, consider an arbitrary matrix Then Similarly, Thus, the identity matrix plays a role in matrix multiplication similar to that of the number 1 in multiplication of real numbers.   "
},
{
  "id": "sec-matrix-multiplication-17",
  "level": "2",
  "url": "sd1.html#sec-matrix-multiplication-17",
  "type": "Remark",
  "number": "5.1.26",
  "title": "",
  "body": " The associative property of matrix multiplication also has a geometric interpretation. Suppose that we first transform a vector by multiplying it by and then transform the resulting vector by multiplying it by . The resulting vector is given by Thus, the product represents the transformation obtained by first applying and then applying .  From this perspective, it is perhaps less surprising that matrix multiplication is not, in general, commutative. Performing two transformations in a different order may result in a different transformation.  "
},
{
  "id": "sec-matrix-multiplication-18",
  "level": "2",
  "url": "sd1.html#sec-matrix-multiplication-18",
  "type": "Example",
  "number": "5.1.27",
  "title": "",
  "body": "  Let us return to the system of differential equations that we considered at the beginning of this section: If we let then we can represent the rates of change of the two dependent variables by the vector Notice that If we let then our system of differential equations can be expressed as   Notice that the matrix transforms the vector of dependent variables into the vector of their rates of change. For example, suppose that at some time we have Then That is, at this particular time, is increasing at a rate of 2 units per unit of time, while is decreasing at a rate of 8 units per unit of time.  Much like a first-order differential equation provides us with information about the rate of change of a single dependent variable, a system of first-order differential equations provides us with information about the rates of change of several dependent variables.   "
},
{
  "id": "def-determinant",
  "level": "2",
  "url": "sd1.html#def-determinant",
  "type": "Definition",
  "number": "5.1.28",
  "title": "Determinant.",
  "body": " Determinant  determinant   The determinant of a square matrix , denoted by , is a scalar value associated with the transformation described by .  Geometrically, the absolute value of the determinant of a real matrix describes the factor by which the matrix scales area, volume, or their higher-dimensional analogues. If the determinant is nonzero, its sign indicates whether the transformation preserves or reverses orientation.  The determinant is only defined for (square) matrices.  The determinant of a matrix is given by   The determinant of a matrix is given by    "
},
{
  "id": "sec-matrix-determinants-4",
  "level": "2",
  "url": "sd1.html#sec-matrix-determinants-4",
  "type": "Example",
  "number": "5.1.29",
  "title": "",
  "body": "  Let Then and   Geometrically, scales area by a factor of 26 and preserves orientation, while scales volume by a factor of 4 and reverses orientation.   "
},
{
  "id": "sec-matrix-determinants-5",
  "level": "2",
  "url": "sd1.html#sec-matrix-determinants-5",
  "type": "Example",
  "number": "5.1.30",
  "title": "",
  "body": "  Suppose that Since is a matrix, it is not a square matrix. Thus, is not defined.   "
},
{
  "id": "sec-matrix-determinants-6",
  "level": "2",
  "url": "sd1.html#sec-matrix-determinants-6",
  "type": "Example",
  "number": "5.1.31",
  "title": "",
  "body": "  To understand the geometric interpretation of the determinant, consider the matrix Suppose that we consider the unit square in whose vertices are given by Multiplying each of these vectors by gives the vectors respectively.  Thus, multiplication by transforms the unit square into a parallelogram. The determinant of is given by Since the area of the original square is 1, the area of the resulting parallelogram is 3.   Multiplication by transforms the unit square into a parallelogram whose area is three times the area of the original square.               A            Area = 1  Area = 3              Further, any region in having area is transformed by into a region having area .   "
},
{
  "id": "sec-matrix-determinants-7",
  "level": "2",
  "url": "sd1.html#sec-matrix-determinants-7",
  "type": "Example",
  "number": "5.1.33",
  "title": "",
  "body": "  Now consider the matrix Multiplying the vectors corresponding to the vertices of the unit square by gives respectively.  Notice that all four of the resulting vectors lie along the same line. Rather than transforming the unit square into a parallelogram, the matrix transforms the unit square into a line segment.  The determinant of is given by This is consistent with our geometric interpretation of the determinant, since the resulting line segment has zero area.   Multiplication by transforms the unit square into a line segment. The resulting region has zero area.               B            Area = 1  Area = 0                  In fact, consider what happens when we multiply an arbitrary vector by : Regardless of the values of and , the resulting vector lies along the line whose equation is . Thus, multiplication by collapses the entire plane onto a line.   "
},
{
  "id": "def-singular-matrix",
  "level": "2",
  "url": "sd1.html#def-singular-matrix",
  "type": "Definition",
  "number": "5.1.35",
  "title": "Singular and Nonsingular Matrices.",
  "body": " Singular and Nonsingular Matrices  matrix (singular)  matrix (nonsingular)   A square matrix is said to be singular if If , then the matrix is said to be nonsingular .   "
},
{
  "id": "sec-matrix-determinants-9",
  "level": "2",
  "url": "sd1.html#sec-matrix-determinants-9",
  "type": "Remark",
  "number": "5.1.36",
  "title": "",
  "body": " In the preceding examples, we saw that multiplication by a singular matrix may transform a two-dimensional region into a one-dimensional region. In particular, distinct vectors may be transformed into the same vector.  Consider again the singular matrix Notice that That is, multiplication by transforms a nonzero vector into the zero vector.  This is not a coincidence. The existence of a nonzero vector which is transformed into the zero vector is closely related to whether or not a matrix is singular.  "
},
{
  "id": "thm-determinant-zero-vector",
  "level": "2",
  "url": "sd1.html#thm-determinant-zero-vector",
  "type": "Theorem",
  "number": "5.1.37",
  "title": "Determinants and Nonzero Solutions.",
  "body": " Determinants and Nonzero Solutions   Let be an matrix. The following statements are equivalent:    .     is singular.    There exists a nonzero vector such that .     Equivalently, if , then the only solution to is .   "
},
{
  "id": "sec-matrix-determinants-11",
  "level": "2",
  "url": "sd1.html#sec-matrix-determinants-11",
  "type": "Example",
  "number": "5.1.38",
  "title": "",
  "body": "  Consider the matrices We would like to determine whether there are nonzero vectors which are transformed into the zero vector by either of these matrices.  For the matrix , we have Since , we know by that the only solution to is .  To see this algebraically, notice that gives us the system of equations Solving this system gives .  For the matrix , we have Thus, we know that there is at least one nonzero vector such that . To determine such a vector, we consider This gives us the system of equations Notice that the first equation is simply twice the second equation. Thus, we only need to satisfy the equation If we let , then the solutions are given by Thus, there are infinitely many vectors which are transformed into the zero vector by , including infinitely many nonzero vectors.   "
},
{
  "id": "sec-matrix-determinants-12",
  "level": "2",
  "url": "sd1.html#sec-matrix-determinants-12",
  "type": "Remark",
  "number": "5.1.39",
  "title": "",
  "body": " Although we can interpret the determinant geometrically, its primary use throughout the remainder of this module will be algebraic. In particular, we will frequently use the determinant to determine whether there are nonzero solutions to equations involving matrices and vectors.  The relationship described in will be particularly important when we begin our discussion of eigenvalues and eigenvectors in the next section.  "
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
