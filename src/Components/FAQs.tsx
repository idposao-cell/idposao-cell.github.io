export default function FAQ() {
  return (
    <div className="container px-4 py-5" id="faqs">
      <h2 className="pb-2">Frequently Asked Questions</h2>
      <div className="accordion" id="accordionExample">

        {/* 1. Што е Rent CPU Wax? */}
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseOne"
              aria-expanded="false"
              aria-controls="collapseOne"
            >
              What is Rent CPU Wax?
            </button>
          </h2>
          <div
            id="collapseOne"
            className="accordion-collapse collapse "
            data-bs-parent="#accordionExample"
          >
            <div className="accordion-body">
              Rent CPU Wax is a CPU renting platform on the WAX blockchain. It allows anyone to rent CPU or deposit WAX and earn from renting to others. The pricing is dynamic and depends on current load and contract settings. Deposits and withdrawals are handled automatically by the smart contract.
              <br />
              <br />
              <strong className="text-danger">
                Disclaimer: All transactions are final and irreversible. Use at your own risk.
              </strong>
            </div>
          </div>
        </div>

        {/* 2. Како се пресметуваат таксите? */}
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseTwo"
              aria-expanded="false"
              aria-controls="pricing"
            >
              How are fees calculated?
            </button>
          </h2>
          <div
            id="pricing"
            className="accordion-collapse collapse"
            data-bs-parent="#accordionExample"
          >
            <div className="accordion-body">
              The fee structure is determined by the contract and may change over time. In general, a multiplier is applied based on the ratio of loaned wax to total wax, and fees may vary depending on the number of days requested and other parameters. Please refer to the latest documentation or contract code for details.
            </div>
          </div>
        </div>

        {/* 3. Дали кодот е јавен? */}
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseThree"
              aria-expanded="false"
              aria-controls="collapseThree"
            >
              Is this code public?
            </button>
          </h2>
          <div
            id="collapseThree"
            className="accordion-collapse collapse"
            data-bs-parent="#accordionExample"
          >
            <div className="accordion-body">
              The source code for this application is not publicly available at the moment. If that changes in the future, we will provide a link here.
            </div>
          </div>
        </div>

        {/* 4. Како заработуваат депонентите? */}
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseFour"
              aria-expanded="false"
              aria-controls="collapseFour"
            >
              How do depositors earn?
            </button>
          </h2>
          <div
            id="collapseFour"
            className="accordion-collapse collapse "
            data-bs-parent="#accordionExample"
          >
            <div className="accordion-body">
              Deposited WAX is pooled and used to provide CPU to renters. A portion of the fees collected from CPU rentals is distributed back to depositors according to the rules defined in the contract. The exact distribution (e.g., percentages for depositors, admin, reserve, and free accounts) depends on the contract configuration.
            </div>
          </div>
        </div>

        {/* 5. Како функционира стeјкинг-от? */}
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseFive"
              aria-expanded="false"
              aria-controls="collapseFive"
            >
              How does staking work?
            </button>
          </h2>
          <div
            id="collapseFive"
            className="accordion-collapse collapse"
            data-bs-parent="#accordionExample"
          >
            <div className="accordion-body">
              When you request CPU, the contract automatically stakes the appropriate amount of resources to your account. It manages staking and unstaking cycles to maximize efficiency.
            </div>
          </div>
        </div>

        {/* 6. Пронајдов бубачка, што да правам? */}
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseSix"
              aria-expanded="false"
              aria-controls="collapseSix"
            >
              I found a bug, what do I do?
            </button>
          </h2>
          <div
            id="collapseSix"
            className="accordion-collapse collapse"
            data-bs-parent="#accordionExample"
          >
            <div className="accordion-body">
              Please report any issues or bugs via our official support channel or contact form. We appreciate your feedback and will do our best to fix problems as quickly as possible.
            </div>
          </div>
        </div>

        {/* 7. Ми треба помош, каде да се обратам? */}
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseSeven"
              aria-expanded="false"
              aria-controls="collapseSeven"
            >
              I need help or have a question—where do I go?
            </button>
          </h2>
          <div
            id="collapseSeven"
            className="accordion-collapse collapse"
            data-bs-parent="#accordionExample"
          >
            <div className="accordion-body">
              You can reach out via our support email or chat. We also have a community Discord and Telegram where you can ask questions and get assistance.
            </div>
          </div>
        </div>

        {/* 8. Зошто почна ова, можам ли да ти верувам? */}
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseEight"
              aria-expanded="false"
              aria-controls="collapseEight"
            >
              Why did you start this, can I trust you?
            </button>
          </h2>
          <div
            id="collapseEight"
            className="accordion-collapse collapse"
            data-bs-parent="#accordionExample"
          >
            <div className="accordion-body">
              This project was started to provide decentralized CPU resources to the WAX community. While we strive to offer reliable service, you should always do your own research and understand the risks involved in using decentralized applications.
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
