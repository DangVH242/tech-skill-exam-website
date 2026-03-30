let currentExam = "";
    let questions = [];

    const exams = [
    {
        title:"Java Basic",
        lang:"java",
        desc:"Test your fundamental knowledge of Java syntax, variables, data types, operators, and basic control structures."
    },
    {
        title:"Java Intermediate",
        lang:"java",
        desc:"Challenge your understanding of object-oriented programming, inheritance, polymorphism, and Java collections."
    },
    {
        title:"Java Advanced",
        lang:"java",
        desc:"Evaluate advanced Java concepts including Streams API, multithreading, concurrency, and Spring Boot basics."
    },
    {
        title:"Python Basic",
        lang:"python",
        desc:"Start your Python journey with variables, loops, conditions, and basic input/output operations."
    },
    {
        title:"Python Intermediate",
        lang:"python",
        desc:"Explore functions, data structures (list, tuple, dictionary), and modular programming in Python."
    },
    {
        title:"Python Advanced",
        lang:"python",
        desc:"Master advanced topics like decorators, generators, OOP, and exception handling in Python."
    },
    {
        title:"C++ Basic",
        lang:"cpp",
        desc:"Learn the fundamentals of C++ including syntax, variables, loops, and basic control structures."
    },
    {
        title:"C++ Intermediate",
        lang:"cpp",
        desc:"Improve your skills with classes, constructors, pointers, and memory management."
    },
    {
        title:"C++ Advanced",
        lang:"cpp",
        desc:"Dive into STL, templates, advanced OOP concepts, and efficient memory handling techniques."
    },
];

    function loadExams(filterLang="all") {
        const list = document.getElementById("examList");
        list.innerHTML = "";
        exams.forEach(e=>{
            if(filterLang==="all" || e.lang===filterLang){
                list.innerHTML += `
                    <div class="card">
                        <h3>${e.title}</h3>
                        <p>${e.desc}</p>
                        <button onclick="startExam('${e.title}')">Take Exam</button>
                    </div>`;
            }
        });
    }
    loadExams();

    function filter(lang){
        document.querySelectorAll(".filters button").forEach(b=>b.classList.remove("active"));
        event.target.classList.add("active");
        loadExams(lang);
    }

    /* QUESTIONS */
    const questionBank = {
        "Java Basic": [
            {q:"What is JVM?", a:["Java Virtual Machine","Variable","Method","None"], c:0},
            {q:"Java is ?", a:["Compiled","Interpreted","Both","None"], c:2},
            {q:"Size of int?", a:["2","4","8","Depends"], c:1},
            {q:"Main method?", a:["start()","main()","run()","init()"], c:1},
            {q:"OOP stands for?", a:["Object","Oriented","Programming","All"], c:3},
            {q:"Loop?", a:["for","if","switch","case"], c:0},
            {q:"String is?", a:["Primitive","Object","None","Both"], c:1},
            {q:"Java runs on?", a:["JVM","CPU","RAM","OS"], c:0},
            {q:"Default int?", a:["0","null","1","-1"], c:0},
            {q:"Keyword?", a:["class","Class","CLASS","None"], c:0}
        ],

        "Java Intermediate": [
            {q:"Which supports inheritance?", a:["class","interface","both","none"], c:2},
            {q:"What is polymorphism?", a:["Many forms","One form","None","Error"], c:0},
            {q:"List type?", a:["ArrayList","HashMap","Set","None"], c:0},
            {q:"Override keyword?", a:["@Override","override","OVERRIDE","None"], c:0},
            {q:"Encapsulation means?", a:["Hide data","Show data","Delete","None"], c:0},
            {q:"Constructor?", a:["Same name class","Different","None","All"], c:0},
            {q:"Access modifier?", a:["public","private","protected","All"], c:3},
            {q:"Interface method default?", a:["public","private","protected","None"], c:0},
            {q:"Collection root?", a:["List","Set","Collection","Map"], c:2},
            {q:"Exception?", a:["Error","Event","Object","None"], c:2}
        ],

        "Java Advanced": [
            {q:"Stream API used for?", a:["Data processing","UI","DB","None"], c:0},
            {q:"Thread create?", a:["Thread class","Runnable","Both","None"], c:2},
            {q:"Lambda is?", a:["Function","Loop","Class","None"], c:0},
            {q:"Spring Boot?", a:["Framework","Language","DB","OS"], c:0},
            {q:"Future used for?", a:["Async","Sync","Loop","None"], c:0},
            {q:"Executor?", a:["Thread pool","Loop","Var","None"], c:0},
            {q:"Optional?", a:["Null handle","Loop","Var","None"], c:0},
            {q:"Map vs FlatMap?", a:["Transform","Loop","None","All"], c:0},
            {q:"JPA?", a:["ORM","UI","Loop","None"], c:0},
            {q:"REST?", a:["API","DB","Loop","None"], c:0}
        ],

        "Python Basic": [
            {q:"Print function?", a:["print()","echo()","write()","log()"], c:0},
            {q:"List type?", a:["[]","{}","()","<>"], c:0},
            {q:"Comment?", a:["#","//","/*","--"], c:0},
            {q:"Indentation?", a:["Required","Optional","None","Error"], c:0},
            {q:"Loop?", a:["for","if","switch","case"], c:0},
            {q:"Variable type?", a:["Dynamic","Static","None","Both"], c:0},
            {q:"Input?", a:["input()","scan()","read()","get()"], c:0},
            {q:"Boolean?", a:["True","true","1","yes"], c:0},
            {q:"String?", a:["'text'","text","123","None"], c:0},
            {q:"Operator?", a:["+", "-", "*", "All"], c:3}
        ],

        "Python Intermediate": [
            {q:"Tuple?", a:["Immutable","Mutable","None","Both"], c:0},
            {q:"Dict?", a:["Key-value","List","Tuple","None"], c:0},
            {q:"Function?", a:["def","func","fn","None"], c:0},
            {q:"Lambda?", a:["Anonymous","Loop","Var","None"], c:0},
            {q:"Module?", a:["File","Class","Loop","None"], c:0},
            {q:"Import?", a:["import","include","using","None"], c:0},
            {q:"Set?", a:["Unique","Duplicate","None","Both"], c:0},
            {q:"Exception?", a:["try","catch","throw","All"], c:3},
            {q:"List comprehension?", a:["Short loop","Long loop","None","Error"], c:0},
            {q:"Range?", a:["Sequence","Loop","None","Both"], c:0}
        ],

        "Python Advanced": [
            {q:"Decorator?", a:["Wrapper","Loop","Var","None"], c:0},
            {q:"Generator?", a:["Yield","Return","Break","None"], c:0},
            {q:"OOP?", a:["Class","Loop","Var","None"], c:0},
            {q:"Async?", a:["async/await","loop","var","None"], c:0},
            {q:"Thread?", a:["Threading","Loop","Var","None"], c:0},
            {q:"GIL?", a:["Lock","Loop","Var","None"], c:0},
            {q:"Context manager?", a:["with","for","if","None"], c:0},
            {q:"Metaclass?", a:["Class of class","Loop","None","All"], c:0},
            {q:"Pickle?", a:["Serialize","Loop","Var","None"], c:0},
            {q:"Numpy?", a:["Library","Loop","Var","None"], c:0}
        ],

        "C++ Basic": [
            {q:"Extension?", a:[".cpp",".java",".py",".c"], c:0},
            {q:"IO?", a:["cout","print","echo","write"], c:0},
            {q:"Loop?", a:["for","if","switch","case"], c:0},
            {q:"Type?", a:["int","float","double","All"], c:3},
            {q:"Main?", a:["main()","start()","run()","init()"], c:0},
            {q:"Comment?", a:["//","--","##","**"], c:0},
            {q:"Header?", a:["#include","import","using","None"], c:0},
            {q:"Namespace?", a:["std","sys","main","None"], c:0},
            {q:"Array?", a:["[]","()","{}","<>"], c:0},
            {q:"Return?", a:["return","exit","break","None"], c:0}
        ],

        "C++ Intermediate": [
            {q:"Pointer?", a:["Address","Value","None","Both"], c:0},
            {q:"Reference?", a:["Alias","Copy","None","Both"], c:0},
            {q:"Class?", a:["OOP","Loop","Var","None"], c:0},
            {q:"Constructor?", a:["Init","Loop","Var","None"], c:0},
            {q:"Destructor?", a:["~Class","Delete","None","All"], c:0},
            {q:"Access?", a:["public","private","protected","All"], c:3},
            {q:"Inheritance?", a:["Yes","No","None","Both"], c:0},
            {q:"Operator overloading?", a:["Yes","No","None","Both"], c:0},
            {q:"STL?", a:["Library","Loop","Var","None"], c:0},
            {q:"Vector?", a:["Dynamic array","Static","None","Both"], c:0}
        ],

        "C++ Advanced": [
            {q:"Template?", a:["Generic","Loop","Var","None"], c:0},
            {q:"Smart pointer?", a:["Auto manage","Manual","None","Both"], c:0},
            {q:"Thread?", a:["std::thread","loop","var","None"], c:0},
            {q:"Move semantics?", a:["Transfer","Copy","None","Both"], c:0},
            {q:"Lambda?", a:["Anonymous","Loop","Var","None"], c:0},
            {q:"RAII?", a:["Resource mgmt","Loop","Var","None"], c:0},
            {q:"Exception?", a:["try","catch","throw","All"], c:3},
            {q:"STL map?", a:["Key-value","List","None","Both"], c:0},
            {q:"Const?", a:["Immutable","Mutable","None","Both"], c:0},
            {q:"Inline?", a:["Optimize","Loop","Var","None"], c:0}
        ]
    };

    let current = 0;
    let answers = [];

    function startExam(title){
        document.getElementById("mainHeader").style.display = "none";
        currentExam = title;
        questions = questionBank[title];

        document.getElementById("examTitle").innerText = title;

        current = 0;
        answers = [];

        document.getElementById("homePage").classList.add("hidden");
        document.getElementById("examPage").classList.remove("hidden");

        showQuestion();
    }

    function showQuestion(){
        let q = questions[current];
        document.getElementById("questionNumber").innerText =
            `Question ${current+1} / 10`;

        document.getElementById("questionText").innerText = q.q;

        let html = "";
        q.a.forEach((opt,i)=>{
            html += `<div class="option ${answers[current]==i?'selected':''}" onclick="select(${i})">${opt}</div>`;
        });
        document.getElementById("options").innerHTML = html;

        document.getElementById("progressBar").style.width =
            ((current+1)/10*100)+"%";

        const nextBtn = document.getElementById("nextBtn");

        if(current === questions.length - 1){
            nextBtn.innerText = "Submit";
        } else {
            nextBtn.innerText = "Next";
        }
    }

    function select(i){
        answers[current]=i;
        showQuestion();
    }

    function next(){
        if(answers[current] === undefined){
            alert("Please select an answer before continuing!");
            return;
        }

        if(current < questions.length - 1){
            current++;
            showQuestion();
        } else {
            submitConfirm();
        }
    }

    function prev(){
        if(current>0){
            current--;
            showQuestion();
        }
    }

    function submit(){
        let score = 0;
        questions.forEach((q,i)=>{
            if(answers[i]===q.c) score++;
        });

        document.getElementById("examPage").classList.add("hidden");
        document.getElementById("resultPage").classList.remove("hidden");

        document.getElementById("scoreText").innerText =
            `Your Score: ${score} / 10`;

        document.getElementById("percentText").innerText =
            `Percentage: ${score*10}%`;
    }

    function submitConfirm(){
        let confirmSubmit = confirm("Are you sure you want to submit the exam?");
        if(confirmSubmit){
            submit();
        }
    }

    function reviewExam(){
        document.getElementById("mainHeader").style.display = "none";
        document.getElementById("resultPage").classList.add("hidden");
        document.getElementById("reviewPage").classList.remove("hidden");

        const container = document.getElementById("reviewContainer");
        container.innerHTML = "";

        questions.forEach((q, index)=>{
            let html = `
                <div class="review-question">
                    <h3>Question ${index+1}</h3>
                    <p>${q.q}</p>
            `;

            q.a.forEach((opt, i)=>{
                let className = "";

                if(answers[index] === i){
                    if(i === q.c){
                        className = "correct";
                    } else {
                        className = "wrong";
                    }
                }

                html += `<div class="option ${className}">${opt}</div>`;
            });

            html += `</div>`;
            container.innerHTML += html;
        });
    }

    function backHome(){
        current = 0;
        answers = [];

        document.getElementById("reviewPage").classList.add("hidden");
        document.getElementById("resultPage").classList.add("hidden");
        document.getElementById("examPage").classList.add("hidden");

        document.getElementById("homePage").classList.remove("hidden");
    }