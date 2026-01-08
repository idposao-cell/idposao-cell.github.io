export default function About() {
  return (
    <div className="container my-5" id="about">
      <div className="p-5 text-center bg-body-tertiary rounded-3">
        <h1 className="text-body-emphasis">About</h1>
        <p className="lead">
          RentCPUWax е нов систем за изнајмување CPU на WAX blockchain. Овозможува секој
          да изнајмува CPU или да депонира WAX и да заработува дел од надоместоците
          што ги плаќаат оние што изнајмуваат. Цената се пресметува динамички според
          моменталната понуда и побарувачка. Корисникот прво плаќа надомест, а потоа
          добива CPU ресурси ставени на негово име. Депонентите добиваат процент од
          собраните такси.
          <br />
          <br />
          <strong className="text-danger">
            Disclaimer: Сите трансакции се конечни и неповратни; користете на
            сопствен ризик. Нема гаранција за профит или враќање на средствата.
          </strong>
        </p>
      </div>
    </div>
  );
}
