// ==========================================
// RUPEETRACK STUDENT
// Expense History + Edit + Delete
// Search + Filter + Date/Time
// LocalStorage
// ==========================================


// ==========================================
// SETUP ELEMENTS
// ==========================================

const setupScreen =
    document.getElementById("setup-screen");

const dashboard =
    document.getElementById("dashboard");

const setupForm =
    document.getElementById("setup-form");

const allowanceInput =
    document.getElementById("monthly-allowance");

const monthDaysInput =
    document.getElementById("month-days");


// ==========================================
// DASHBOARD ELEMENTS
// ==========================================

const remainingBalance =
    document.getElementById("remaining-balance");

const monthlyTotal =
    document.getElementById("monthly-total");

const totalSpent =
    document.getElementById("total-spent");

const dailyLimit =
    document.getElementById("daily-limit");

const todaySpent =
    document.getElementById("today-spent");

const budgetProgress =
    document.getElementById("budget-progress");

const budgetUsed =
    document.getElementById("budget-used");

const resetBudget =
    document.getElementById("reset-budget");


// ==========================================
// EXPENSE ELEMENTS
// ==========================================

const expenseForm =
    document.getElementById("expense-form");

const expenseName =
    document.getElementById("expense-name");

const expenseAmount =
    document.getElementById("expense-amount");

const expenseCategory =
    document.getElementById("expense-category");

const expenseHistory =
    document.getElementById("expense-history");

const expenseSearch =
    document.getElementById("expense-search");

const historyFilter =
    document.getElementById("history-filter");

const expenseCount =
    document.getElementById("expense-count");


// ==========================================
// EDIT MODAL
// ==========================================

const editModal =
    document.getElementById("edit-modal");

const closeModal =
    document.getElementById("close-modal");

const editForm =
    document.getElementById("edit-form");

const editName =
    document.getElementById("edit-name");

const editAmount =
    document.getElementById("edit-amount");

const editCategory =
    document.getElementById("edit-category");


// Currently editing expense ID
let editingExpenseId = null;


// ==========================================
// SAVINGS GOAL
// ==========================================

const goalForm =
    document.getElementById("goal-form");

const goalName =
    document.getElementById("goal-name");

const goalAmount =
    document.getElementById("goal-amount");

const goalDisplay =
    document.getElementById("goal-display");

const goalTitle =
    document.getElementById("goal-title");

const goalProgressText =
    document.getElementById(
        "goal-progress-text"
    );

const goalProgress =
    document.getElementById(
        "goal-progress"
    );

const addSaving =
    document.getElementById("add-saving");


// ==========================================
// LOAD DATA
// ==========================================

let budget =
    JSON.parse(
        localStorage.getItem(
            "rupeeTrackBudget"
        )
    );


let expenses =
    JSON.parse(
        localStorage.getItem(
            "rupeeTrackExpenses"
        )
    ) || [];


let savingsGoal =
    JSON.parse(
        localStorage.getItem(
            "rupeeTrackGoal"
        )
    );


// ==========================================
// NEPALI NUMBER
// ==========================================

function nepaliNumber(number) {

    const digits = [
        "०",
        "१",
        "२",
        "३",
        "४",
        "५",
        "६",
        "७",
        "८",
        "९"
    ];

    return String(
        Math.round(Number(number))
    ).replace(
        /\d/g,
        digit => digits[digit]
    );
}


// ==========================================
// MONEY FORMAT
// ==========================================

function formatMoney(amount) {

    return "रु " +
        nepaliNumber(
            Number(amount)
        );
}


// ==========================================
// SAVE DATA
// ==========================================

function saveBudget() {

    localStorage.setItem(
        "rupeeTrackBudget",
        JSON.stringify(budget)
    );
}


function saveExpenses() {

    localStorage.setItem(
        "rupeeTrackExpenses",
        JSON.stringify(expenses)
    );
}


function saveGoal() {

    localStorage.setItem(
        "rupeeTrackGoal",
        JSON.stringify(savingsGoal)
    );
}


// ==========================================
// FORMAT DATE & TIME
// ==========================================

function formatDateTime(dateString) {

    const date =
        new Date(dateString);


    const day =
        String(
            date.getDate()
        ).padStart(2, "0");


    const month =
        String(
            date.getMonth() + 1
        ).padStart(2, "0");


    const year =
        date.getFullYear();


    let hours =
        date.getHours();


    const minutes =
        String(
            date.getMinutes()
        ).padStart(2, "0");


    const period =
        hours >= 12
            ? "PM"
            : "AM";


    hours =
        hours % 12 || 12;


    return `${day}/${month}/${year} • ${hours}:${minutes} ${period}`;
}


// ==========================================
// TODAY KEY
// ==========================================

function getTodayKey() {

    const date =
        new Date();


    const year =
        date.getFullYear();


    const month =
        String(
            date.getMonth() + 1
        ).padStart(2, "0");


    const day =
        String(
            date.getDate()
        ).padStart(2, "0");


    return `${year}-${month}-${day}`;
}


// ==========================================
// SHOW DASHBOARD
// ==========================================

function showDashboard() {

    setupScreen.classList.add(
        "hidden"
    );

    dashboard.classList.remove(
        "hidden"
    );

    updateDashboard();

    renderExpenses();

    updateGoal();
}


// ==========================================
// SETUP BUDGET
// ==========================================

setupForm.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        const allowance =
            Number(
                allowanceInput.value
            );


        const days =
            Number(
                monthDaysInput.value
            );


        if (
            allowance <= 0 ||
            days <= 0
        ) {

            alert(
                "कृपया सही budget र दिनहरू राख्नुहोस्।"
            );

            return;
        }


        budget = {

            allowance: allowance,

            days: days,

            createdAt:
                new Date().toISOString()

        };


        saveBudget();

        showDashboard();

    }
);


// ==========================================
// TOTAL EXPENSE
// ==========================================

function getTotalSpent() {

    return expenses.reduce(
        (total, expense) => {

            return total +
                Number(
                    expense.amount
                );

        },
        0
    );
}


// ==========================================
// TODAY EXPENSE
// ==========================================

function getTodaySpent() {

    const today =
        getTodayKey();


    return expenses
        .filter(
            expense =>
                expense.date === today
        )
        .reduce(
            (total, expense) => {

                return total +
                    Number(
                        expense.amount
                    );

            },
            0
        );
}


// ==========================================
// UPDATE DASHBOARD
// ==========================================

function updateDashboard() {

    if (!budget) {
        return;
    }


    const allowance =
        Number(
            budget.allowance
        );


    const spent =
        getTotalSpent();


    const remaining =
        allowance - spent;


    const daily =
        allowance /
        Number(
            budget.days
        );


    const today =
        getTodaySpent();


    monthlyTotal.textContent =
        formatMoney(
            allowance
        );


    totalSpent.textContent =
        formatMoney(
            spent
        );


    remainingBalance.textContent =
        formatMoney(
            remaining
        );


    dailyLimit.textContent =
        formatMoney(
            daily
        );


    todaySpent.textContent =
        formatMoney(
            today
        );


    let percentage =
        (spent / allowance) * 100;


    percentage =
        Math.max(
            percentage,
            0
        );


    const displayPercentage =
        Math.min(
            percentage,
            100
        );


    budgetProgress.style.width =
        displayPercentage + "%";


    budgetUsed.textContent =
        nepaliNumber(
            Math.round(
                percentage
            )
        ) +
        "% खर्च भयो";


    if (remaining < 0) {

        remainingBalance.style.color =
            "#f87171";

    } else {

        remainingBalance.style.color =
            "white";

    }

}


// ==========================================
// ADD EXPENSE
// ==========================================

expenseForm.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        const name =
            expenseName.value.trim();


        const amount =
            Number(
                expenseAmount.value
            );


        const category =
            expenseCategory.value;


        if (
            !name ||
            amount <= 0
        ) {

            alert(
                "कृपया सही expense विवरण र रकम राख्नुहोस्।"
            );

            return;
        }


        const now =
            new Date();


        const expense = {

            id: Date.now(),

            name: name,

            amount: amount,

            category: category,

            date: getTodayKey(),

            createdAt:
                now.toISOString()

        };


        expenses.unshift(
            expense
        );


        saveExpenses();


        expenseForm.reset();


        updateDashboard();

        renderExpenses();


        showMessage(
            "खर्च सफलतापूर्वक थपियो।"
        );

    }
);


// ==========================================
// RENDER EXPENSES
// ==========================================

function renderExpenses() {

    const searchTerm =
        expenseSearch.value
            .trim()
            .toLowerCase();


    const selectedCategory =
        historyFilter.value;


    let filteredExpenses =
        expenses.filter(
            expense => {

                const matchesSearch =
                    expense.name
                        .toLowerCase()
                        .includes(
                            searchTerm
                        );


                const matchesCategory =
                    selectedCategory === "all" ||
                    expense.category ===
                        selectedCategory;


                return (
                    matchesSearch &&
                    matchesCategory
                );

            }
        );


    expenseCount.textContent =
        nepaliNumber(
            filteredExpenses.length
        );


    if (
        filteredExpenses.length === 0
    ) {

        expenseHistory.innerHTML = `

            <div class="empty-state">

                <div class="empty-icon">
                    रु
                </div>

                <h3>
                    कुनै खर्च भेटिएन
                </h3>

                <p>
                    Search वा filter परिवर्तन गर्नुहोस्।
                </p>

            </div>

        `;

        return;
    }


    expenseHistory.innerHTML =
        filteredExpenses
            .map(
                expense =>
                    createExpenseHTML(
                        expense
                    )
            )
            .join("");


    attachExpenseActions();

}


// ==========================================
// EXPENSE HTML
// ==========================================

function createExpenseHTML(
    expense
) {

    return `

        <article
            class="expense-item"
            data-id="${expense.id}"
        >

            <div class="expense-main">

                <div class="expense-title">
                    ${escapeHTML(
                        expense.name
                    )}
                </div>


                <div class="expense-meta">

                    <span
                        class="expense-category"
                    >
                        ${getCategoryName(
                            expense.category
                        )}
                    </span>


                    <span
                        class="expense-date"
                    >
                        ${formatDateTime(
                            expense.createdAt
                        )}
                    </span>

                </div>

            </div>


            <div class="expense-right">

                <div class="expense-amount">
                    - ${formatMoney(
                        expense.amount
                    )}
                </div>


                <div class="expense-actions">

                    <button
                        type="button"
                        class="action-button edit-button"
                        data-action="edit"
                        data-id="${expense.id}"
                    >
                        Edit
                    </button>


                    <button
                        type="button"
                        class="action-button delete-button"
                        data-action="delete"
                        data-id="${expense.id}"
                    >
                        Delete
                    </button>

                </div>

            </div>

        </article>

    `;

}


// ==========================================
// CATEGORY NAMES
// ==========================================

function getCategoryName(
    category
) {

    const categories = {

        Food: "खाना / खाजा",

        Transport: "यातायात",

        College: "College",

        Mobile: "Mobile / Data",

        Entertainment: "Entertainment",

        Shopping: "Shopping",

        Other: "अन्य"

    };


    return (
        categories[category] ||
        category
    );

}


// ==========================================
// ESCAPE HTML
// Prevent unsafe HTML injection
// ==========================================

function escapeHTML(value) {

    return String(value)
        .replace(
            /&/g,
            "&amp;"
        )
        .replace(
            /</g,
            "&lt;"
        )
        .replace(
            />/g,
            "&gt;"
        )
        .replace(
            /"/g,
            "&quot;"
        )
        .replace(
            /'/g,
            "&#039;"
        );

}


// ==========================================
// ATTACH EDIT / DELETE
// ==========================================

function attachExpenseActions() {

    const buttons =
        document.querySelectorAll(
            "[data-action]"
        );


    buttons.forEach(
        button => {

            button.addEventListener(
                "click",
                function() {

                    const id =
                        Number(
                            this.dataset.id
                        );


                    const action =
                        this.dataset.action;


                    if (
                        action === "edit"
                    ) {

                        openEditModal(id);

                    }


                    if (
                        action === "delete"
                    ) {

                        deleteExpense(id);

                    }

                }
            );

        }
    );

}


// ==========================================
// OPEN EDIT MODAL
// ==========================================

function openEditModal(id) {

    const expense =
        expenses.find(
            item =>
                item.id === id
        );


    if (!expense) {
        return;
    }


    editingExpenseId =
        id;


    editName.value =
        expense.name;


    editAmount.value =
        expense.amount;


    editCategory.value =
        expense.category;


    editModal.classList.remove(
        "hidden"
    );

}


// ==========================================
// CLOSE EDIT MODAL
// ==========================================

function closeEditModal() {

    editingExpenseId =
        null;


    editModal.classList.add(
        "hidden"
    );

}


closeModal.addEventListener(
    "click",
    closeEditModal
);


// Close when clicking outside modal

editModal.addEventListener(
    "click",
    function(event) {

        if (
            event.target ===
            editModal
        ) {

            closeEditModal();

        }

    }
);


// ==========================================
// SAVE EDIT
// ==========================================

editForm.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        if (
            editingExpenseId === null
        ) {

            return;
        }


        const expense =
            expenses.find(
                item =>
                    item.id ===
                    editingExpenseId
            );


        if (!expense) {
            return;
        }


        const name =
            editName.value.trim();


        const amount =
            Number(
                editAmount.value
            );


        const category =
            editCategory.value;


        if (
            !name ||
            amount <= 0
        ) {

            alert(
                "कृपया सही विवरण र रकम राख्नुहोस्।"
            );

            return;
        }


        expense.name =
            name;


        expense.amount =
            amount;


        expense.category =
            category;


        saveExpenses();


        closeEditModal();


        updateDashboard();

        renderExpenses();


        showMessage(
            "Expense update भयो।"
        );

    }
);


// ==========================================
// DELETE EXPENSE
// ==========================================

function deleteExpense(id) {

    const expense =
        expenses.find(
            item =>
                item.id === id
        );


    if (!expense) {
        return;
    }


    const confirmed =
        confirm(
            `"${expense.name}" को खर्च delete गर्ने?`
        );


    if (!confirmed) {
        return;
    }


    expenses =
        expenses.filter(
            item =>
                item.id !== id
        );


    saveExpenses();


    updateDashboard();

    renderExpenses();


    showMessage(
        "Expense delete भयो।"
    );

}


// ==========================================
// SEARCH
// ==========================================

expenseSearch.addEventListener(
    "input",
    renderExpenses
);


// ==========================================
// FILTER
// ==========================================

historyFilter.addEventListener(
    "change",
    renderExpenses
);


// ==========================================
// SAVINGS GOAL
// ==========================================

goalForm.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        const name =
            goalName.value.trim();


        const target =
            Number(
                goalAmount.value
            );


        if (
            !name ||
            target <= 0
        ) {

            alert(
                "कृपया goal र target amount राख्नुहोस्।"
            );

            return;
        }


        savingsGoal = {

            name: name,

            target: target,

            saved: 0

        };


        saveGoal();


        updateGoal();


        goalForm.reset();


        showMessage(
            "Savings goal save भयो।"
        );

    }
);


// ==========================================
// UPDATE GOAL
// ==========================================

function updateGoal() {

    if (!savingsGoal) {

        goalDisplay.classList.add(
            "hidden"
        );

        return;
    }


    goalDisplay.classList.remove(
        "hidden"
    );


    goalTitle.textContent =
        savingsGoal.name;


    const saved =
        Number(
            savingsGoal.saved
        );


    const target =
        Number(
            savingsGoal.target
        );


    goalProgressText.textContent =
        formatMoney(saved) +
        " / " +
        formatMoney(target);


    let percentage =
        (saved / target) * 100;


    percentage =
        Math.min(
            Math.max(
                percentage,
                0
            ),
            100
        );


    goalProgress.style.width =
        percentage + "%";

}


// ==========================================
// ADD SAVING
// ==========================================

addSaving.addEventListener(
    "click",
    function() {

        if (!savingsGoal) {
            return;
        }


        const amount =
            Number(
                prompt(
                    "कति रकम saving गर्नुभयो?"
                )
            );


        if (
            !amount ||
            amount <= 0
        ) {

            return;
        }


        savingsGoal.saved +=
            amount;


        if (
            savingsGoal.saved >
            savingsGoal.target
        ) {

            savingsGoal.saved =
                savingsGoal.target;

        }


        saveGoal();


        updateGoal();


        showMessage(
            "Saving update भयो।"
        );

    }
);


// ==========================================
// RESET EVERYTHING
// ==========================================

resetBudget.addEventListener(
    "click",
    function() {

        const confirmed =
            confirm(
                "Budget reset गर्दा सबै expense र savings data हट्नेछ। Continue?"
            );


        if (!confirmed) {
            return;
        }


        localStorage.removeItem(
            "rupeeTrackBudget"
        );


        localStorage.removeItem(
            "rupeeTrackExpenses"
        );


        localStorage.removeItem(
            "rupeeTrackGoal"
        );


        budget = null;

        expenses = [];

        savingsGoal = null;


        dashboard.classList.add(
            "hidden"
        );


        setupScreen.classList.remove(
            "hidden"
        );


        allowanceInput.value =
            "";


        monthDaysInput.value =
            "30";


        expenseHistory.innerHTML = `

            <div class="empty-state">

                <div class="empty-icon">
                    रु
                </div>

                <h3>
                    अहिलेसम्म खर्च छैन
                </h3>

                <p>
                    माथिबाट आफ्नो पहिलो expense थप्नुहोस्।
                </p>

            </div>

        `;

    }
);


// ==========================================
// MESSAGE
// ==========================================

function showMessage(message) {

    const box =
        document.createElement(
            "div"
        );


    box.textContent =
        message;


    box.style.position =
        "fixed";


    box.style.left =
        "50%";


    box.style.bottom =
        "25px";


    box.style.transform =
        "translateX(-50%)";


    box.style.background =
        "#111827";


    box.style.color =
        "white";


    box.style.padding =
        "12px 18px";


    box.style.borderRadius =
        "10px";


    box.style.fontSize =
        "14px";


    box.style.fontWeight =
        "600";


    box.style.zIndex =
        "9999";


    document.body.appendChild(
        box
    );


    setTimeout(
        function() {

            box.remove();

        },
        2200
    );

}


// ==========================================
// INITIAL LOAD
// ==========================================

if (budget) {

    showDashboard();

} else {

    setupScreen.classList.remove(
        "hidden"
    );

    dashboard.classList.add(
        "hidden"
    );

}