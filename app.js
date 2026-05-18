const TEAMS = ["BUFALA, C.F. C", "CATALONIA, U.B. C", "CONGRÉS CLUB ESP. A", "ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B", "EUROPA, C.E. C", "L'HOSPITALET, CENTRE ESPORTS E", "MARTINENC, F.C. B", "POBLE NOU, AT. A", "Pª BARC. ANGUERA D", "Pª BARC. BARCINO, CE B", "Pª BARC. CINC COPES B", "SANT ANDREU, U.E D", "SARRIA, C.P. C", "TECNOFUTBOL C.F A", "TURO PEIRA, C.C.D. A", "VILA OLIMPICA CLUB ESP. C"];

const OFFICIAL_RESULTS = {
  "J1|POBLE NOU, AT. A|L'HOSPITALET, CENTRE ESPORTS E": [
    1,
    3
  ],
  "J1|ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B|Pª BARC. BARCINO, CE B": [
    4,
    3
  ],
  "J1|SARRIA, C.P. C|CATALONIA, U.B. C": [
    1,
    3
  ],
  "J1|SANT ANDREU, U.E D|EUROPA, C.E. C": [
    0,
    4
  ],
  "J1|MARTINENC, F.C. B|Pª BARC. ANGUERA D": [
    10,
    3
  ],
  "J1|Pª BARC. CINC COPES B|TURO PEIRA, C.C.D. A": [
    3,
    3
  ],
  "J1|TECNOFUTBOL C.F A|BUFALA, C.F. C": [
    4,
    1
  ],
  "J1|VILA OLIMPICA CLUB ESP. C|CONGRÉS CLUB ESP. A": [
    1,
    7
  ],
  "J2|Pª BARC. ANGUERA D|SARRIA, C.P. C": [
    4,
    2
  ],
  "J2|Pª BARC. BARCINO, CE B|SANT ANDREU, U.E D": [
    3,
    3
  ],
  "J2|TURO PEIRA, C.C.D. A|POBLE NOU, AT. A": [
    3,
    3
  ],
  "J2|EUROPA, C.E. C|VILA OLIMPICA CLUB ESP. C": [
    6,
    2
  ],
  "J2|CONGRÉS CLUB ESP. A|MARTINENC, F.C. B": [
    5,
    2
  ],
  "J2|BUFALA, C.F. C|ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B": [
    7,
    3
  ],
  "J2|CATALONIA, U.B. C|Pª BARC. CINC COPES B": [
    4,
    0
  ],
  "J2|L'HOSPITALET, CENTRE ESPORTS E|TECNOFUTBOL C.F A": [
    3,
    0
  ],
  "J3|Pª BARC. ANGUERA D|CONGRÉS CLUB ESP. A": [
    0,
    6
  ],
  "J3|POBLE NOU, AT. A|CATALONIA, U.B. C": [
    2,
    2
  ],
  "J3|ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B|L'HOSPITALET, CENTRE ESPORTS E": [
    1,
    0
  ],
  "J3|SARRIA, C.P. C|Pª BARC. CINC COPES B": [
    1,
    3
  ],
  "J3|VILA OLIMPICA CLUB ESP. C|Pª BARC. BARCINO, CE B": [
    3,
    3
  ],
  "J3|MARTINENC, F.C. B|EUROPA, C.E. C": [
    0,
    6
  ],
  "J3|TECNOFUTBOL C.F A|TURO PEIRA, C.C.D. A": [
    5,
    2
  ],
  "J3|SANT ANDREU, U.E D|BUFALA, C.F. C": [
    3,
    0
  ],
  "J4|EUROPA, C.E. C|Pª BARC. ANGUERA D": [
    6,
    0
  ],
  "J4|Pª BARC. BARCINO, CE B|MARTINENC, F.C. B": [
    2,
    3
  ],
  "J4|TURO PEIRA, C.C.D. A|ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B": [
    2,
    2
  ],
  "J4|CONGRÉS CLUB ESP. A|SARRIA, C.P. C": [
    7,
    2
  ],
  "J4|CATALONIA, U.B. C|TECNOFUTBOL C.F A": [
    3,
    0
  ],
  "J4|BUFALA, C.F. C|VILA OLIMPICA CLUB ESP. C": [
    6,
    3
  ],
  "J4|Pª BARC. CINC COPES B|POBLE NOU, AT. A": [
    2,
    2
  ],
  "J4|L'HOSPITALET, CENTRE ESPORTS E|SANT ANDREU, U.E D": [
    4,
    1
  ],
  "J5|Pª BARC. ANGUERA D|Pª BARC. BARCINO, CE B": [
    5,
    2
  ],
  "J5|VILA OLIMPICA CLUB ESP. C|L'HOSPITALET, CENTRE ESPORTS E": [
    0,
    0
  ],
  "J5|ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B|CATALONIA, U.B. C": [
    4,
    1
  ],
  "J5|SARRIA, C.P. C|POBLE NOU, AT. A": [
    5,
    3
  ],
  "J5|CONGRÉS CLUB ESP. A|EUROPA, C.E. C": [
    3,
    6
  ],
  "J5|SANT ANDREU, U.E D|TURO PEIRA, C.C.D. A": [
    3,
    1
  ],
  "J5|MARTINENC, F.C. B|BUFALA, C.F. C": [
    4,
    2
  ],
  "J5|TECNOFUTBOL C.F A|Pª BARC. CINC COPES B": [
    5,
    3
  ],
  "J6|Pª BARC. BARCINO, CE B|CONGRÉS CLUB ESP. A": [
    2,
    11
  ],
  "J6|Pª BARC. CINC COPES B|ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B": [
    1,
    7
  ],
  "J6|TURO PEIRA, C.C.D. A|VILA OLIMPICA CLUB ESP. C": [
    4,
    1
  ],
  "J6|POBLE NOU, AT. A|TECNOFUTBOL C.F A": [
    1,
    2
  ],
  "J6|EUROPA, C.E. C|SARRIA, C.P. C": [
    8,
    1
  ],
  "J6|BUFALA, C.F. C|Pª BARC. ANGUERA D": [
    3,
    5
  ],
  "J6|CATALONIA, U.B. C|SANT ANDREU, U.E D": [
    3,
    1
  ],
  "J6|L'HOSPITALET, CENTRE ESPORTS E|MARTINENC, F.C. B": [
    1,
    6
  ],
  "J7|Pª BARC. ANGUERA D|L'HOSPITALET, CENTRE ESPORTS E": [
    3,
    4
  ],
  "J7|EUROPA, C.E. C|Pª BARC. BARCINO, CE B": [
    8,
    2
  ],
  "J7|CONGRÉS CLUB ESP. A|BUFALA, C.F. C": [
    8,
    3
  ],
  "J7|ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B|POBLE NOU, AT. A": [
    2,
    1
  ],
  "J7|SARRIA, C.P. C|TECNOFUTBOL C.F A": [
    5,
    4
  ],
  "J7|SANT ANDREU, U.E D|Pª BARC. CINC COPES B": [
    4,
    1
  ],
  "J7|VILA OLIMPICA CLUB ESP. C|CATALONIA, U.B. C": [
    1,
    5
  ],
  "J7|MARTINENC, F.C. B|TURO PEIRA, C.C.D. A": [
    9,
    1
  ],
  "J8|Pª BARC. BARCINO, CE B|SARRIA, C.P. C": [
    3,
    6
  ],
  "J8|TURO PEIRA, C.C.D. A|Pª BARC. ANGUERA D": [
    2,
    3
  ],
  "J8|POBLE NOU, AT. A|SANT ANDREU, U.E D": [
    1,
    3
  ],
  "J8|TECNOFUTBOL C.F A|ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B": [
    3,
    1
  ],
  "J8|CATALONIA, U.B. C|MARTINENC, F.C. B": [
    3,
    3
  ],
  "J8|BUFALA, C.F. C|EUROPA, C.E. C": [
    2,
    10
  ],
  "J8|Pª BARC. CINC COPES B|VILA OLIMPICA CLUB ESP. C": [
    4,
    2
  ],
  "J8|L'HOSPITALET, CENTRE ESPORTS E|CONGRÉS CLUB ESP. A": [
    1,
    4
  ],
  "J9|MARTINENC, F.C. B|Pª BARC. CINC COPES B": [
    9,
    1
  ],
  "J9|Pª BARC. ANGUERA D|CATALONIA, U.B. C": [
    3,
    6
  ],
  "J9|Pª BARC. BARCINO, CE B|BUFALA, C.F. C": [
    3,
    3
  ],
  "J9|CONGRÉS CLUB ESP. A|TURO PEIRA, C.C.D. A": [
    4,
    1
  ],
  "J9|SANT ANDREU, U.E D|TECNOFUTBOL C.F A": [
    6,
    3
  ],
  "J9|SARRIA, C.P. C|ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B": [
    3,
    0
  ],
  "J9|EUROPA, C.E. C|L'HOSPITALET, CENTRE ESPORTS E": [
    6,
    3
  ],
  "J9|VILA OLIMPICA CLUB ESP. C|POBLE NOU, AT. A": [
    3,
    6
  ],
  "J10|ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B|SANT ANDREU, U.E D": [
    3,
    2
  ],
  "J10|POBLE NOU, AT. A|MARTINENC, F.C. B": [
    2,
    5
  ],
  "J10|CATALONIA, U.B. C|CONGRÉS CLUB ESP. A": [
    1,
    1
  ],
  "J10|Pª BARC. CINC COPES B|Pª BARC. ANGUERA D": [
    3,
    1
  ],
  "J10|TURO PEIRA, C.C.D. A|EUROPA, C.E. C": [
    0,
    3
  ],
  "J10|BUFALA, C.F. C|SARRIA, C.P. C": [
    3,
    4
  ],
  "J10|TECNOFUTBOL C.F A|VILA OLIMPICA CLUB ESP. C": [
    2,
    3
  ],
  "J10|L'HOSPITALET, CENTRE ESPORTS E|Pª BARC. BARCINO, CE B": [
    4,
    0
  ],
  "J11|MARTINENC, F.C. B|TECNOFUTBOL C.F A": [
    6,
    0
  ],
  "J11|Pª BARC. ANGUERA D|POBLE NOU, AT. A": [
    1,
    0
  ],
  "J11|Pª BARC. BARCINO, CE B|TURO PEIRA, C.C.D. A": [
    2,
    2
  ],
  "J11|VILA OLIMPICA CLUB ESP. C|ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B": [
    0,
    4
  ],
  "J11|EUROPA, C.E. C|CATALONIA, U.B. C": [
    8,
    1
  ],
  "J11|SARRIA, C.P. C|SANT ANDREU, U.E D": [
    2,
    3
  ],
  "J11|BUFALA, C.F. C|L'HOSPITALET, CENTRE ESPORTS E": [
    4,
    9
  ],
  "J11|CONGRÉS CLUB ESP. A|Pª BARC. CINC COPES B": [
    8,
    0
  ],
  "J12|TURO PEIRA, C.C.D. A|BUFALA, C.F. C": [
    3,
    4
  ],
  "J12|POBLE NOU, AT. A|CONGRÉS CLUB ESP. A": [
    4,
    4
  ],
  "J12|ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B|MARTINENC, F.C. B": [
    6,
    3
  ],
  "J12|L'HOSPITALET, CENTRE ESPORTS E|SARRIA, C.P. C": [
    2,
    4
  ],
  "J12|Pª BARC. CINC COPES B|EUROPA, C.E. C": [
    1,
    10
  ],
  "J12|SANT ANDREU, U.E D|VILA OLIMPICA CLUB ESP. C": [
    2,
    2
  ],
  "J12|TECNOFUTBOL C.F A|Pª BARC. ANGUERA D": [
    3,
    3
  ],
  "J12|CATALONIA, U.B. C|Pª BARC. BARCINO, CE B": [
    6,
    1
  ],
  "J13|Pª BARC. ANGUERA D|ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B": [
    3,
    3
  ],
  "J13|Pª BARC. BARCINO, CE B|Pª BARC. CINC COPES B": [
    8,
    1
  ],
  "J13|EUROPA, C.E. C|POBLE NOU, AT. A": [
    10,
    0
  ],
  "J13|CONGRÉS CLUB ESP. A|TECNOFUTBOL C.F A": [
    1,
    2
  ],
  "J13|BUFALA, C.F. C|CATALONIA, U.B. C": [
    3,
    3
  ],
  "J13|MARTINENC, F.C. B|SANT ANDREU, U.E D": [
    6,
    3
  ],
  "J13|SARRIA, C.P. C|VILA OLIMPICA CLUB ESP. C": [
    5,
    3
  ],
  "J13|L'HOSPITALET, CENTRE ESPORTS E|TURO PEIRA, C.C.D. A": [
    2,
    2
  ],
  "J14|Pª BARC. CINC COPES B|BUFALA, C.F. C": [
    3,
    1
  ],
  "J14|POBLE NOU, AT. A|Pª BARC. BARCINO, CE B": [
    3,
    0
  ],
  "J14|ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B|CONGRÉS CLUB ESP. A": [
    0,
    4
  ],
  "J14|SARRIA, C.P. C|TURO PEIRA, C.C.D. A": [
    1,
    2
  ],
  "J14|SANT ANDREU, U.E D|Pª BARC. ANGUERA D": [
    1,
    6
  ],
  "J14|CATALONIA, U.B. C|L'HOSPITALET, CENTRE ESPORTS E": [
    3,
    2
  ],
  "J14|VILA OLIMPICA CLUB ESP. C|MARTINENC, F.C. B": [
    3,
    2
  ],
  "J14|TECNOFUTBOL C.F A|EUROPA, C.E. C": [
    3,
    5
  ],
  "J15|Pª BARC. ANGUERA D|VILA OLIMPICA CLUB ESP. C": [
    2,
    3
  ],
  "J15|EUROPA, C.E. C|ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B": [
    6,
    2
  ],
  "J15|L'HOSPITALET, CENTRE ESPORTS E|Pª BARC. CINC COPES B": [
    4,
    2
  ],
  "J15|CONGRÉS CLUB ESP. A|SANT ANDREU, U.E D": [
    2,
    1
  ],
  "J15|MARTINENC, F.C. B|SARRIA, C.P. C": [
    1,
    0
  ],
  "J15|BUFALA, C.F. C|POBLE NOU, AT. A": [
    1,
    2
  ],
  "J15|TURO PEIRA, C.C.D. A|CATALONIA, U.B. C": [
    0,
    1
  ],
  "J15|Pª BARC. BARCINO, CE B|TECNOFUTBOL C.F A": [
    4,
    3
  ],
  "J16|Pª BARC. ANGUERA D|MARTINENC, F.C. B": [
    1,
    2
  ],
  "J16|Pª BARC. BARCINO, CE B|ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B": [
    0,
    5
  ],
  "J16|EUROPA, C.E. C|SANT ANDREU, U.E D": [
    5,
    1
  ],
  "J16|CONGRÉS CLUB ESP. A|VILA OLIMPICA CLUB ESP. C": [
    7,
    0
  ],
  "J16|CATALONIA, U.B. C|SARRIA, C.P. C": [
    4,
    0
  ],
  "J16|L'HOSPITALET, CENTRE ESPORTS E|POBLE NOU, AT. A": [
    4,
    2
  ],
  "J16|BUFALA, C.F. C|TECNOFUTBOL C.F A": [
    2,
    1
  ],
  "J16|TURO PEIRA, C.C.D. A|Pª BARC. CINC COPES B": [
    5,
    1
  ],
  "J17|MARTINENC, F.C. B|CONGRÉS CLUB ESP. A": [
    7,
    6
  ],
  "J17|Pª BARC. CINC COPES B|CATALONIA, U.B. C": [
    1,
    4
  ],
  "J17|VILA OLIMPICA CLUB ESP. C|EUROPA, C.E. C": [
    1,
    11
  ],
  "J17|SANT ANDREU, U.E D|Pª BARC. BARCINO, CE B": [
    3,
    1
  ],
  "J17|TECNOFUTBOL C.F A|L'HOSPITALET, CENTRE ESPORTS E": [
    3,
    1
  ],
  "J17|POBLE NOU, AT. A|TURO PEIRA, C.C.D. A": [
    4,
    3
  ],
  "J17|SARRIA, C.P. C|Pª BARC. ANGUERA D": [
    3,
    5
  ],
  "J17|ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B|BUFALA, C.F. C": [
    3,
    2
  ],
  "J18|Pª BARC. CINC COPES B|SARRIA, C.P. C": [
    1,
    1
  ],
  "J18|TURO PEIRA, C.C.D. A|TECNOFUTBOL C.F A": [
    3,
    2
  ],
  "J18|EUROPA, C.E. C|MARTINENC, F.C. B": [
    10,
    2
  ],
  "J18|CONGRÉS CLUB ESP. A|Pª BARC. ANGUERA D": [
    5,
    2
  ],
  "J18|L'HOSPITALET, CENTRE ESPORTS E|ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B": [
    1,
    1
  ],
  "J18|Pª BARC. BARCINO, CE B|VILA OLIMPICA CLUB ESP. C": [
    3,
    1
  ],
  "J18|BUFALA, C.F. C|SANT ANDREU, U.E D": [
    2,
    2
  ],
  "J18|CATALONIA, U.B. C|POBLE NOU, AT. A": [
    3,
    2
  ],
  "J19|MARTINENC, F.C. B|Pª BARC. BARCINO, CE B": [
    6,
    2
  ],
  "J19|SANT ANDREU, U.E D|L'HOSPITALET, CENTRE ESPORTS E": [
    3,
    1
  ],
  "J19|POBLE NOU, AT. A|Pª BARC. CINC COPES B": [
    3,
    2
  ],
  "J19|ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B|TURO PEIRA, C.C.D. A": [
    3,
    3
  ],
  "J19|SARRIA, C.P. C|CONGRÉS CLUB ESP. A": [
    5,
    5
  ],
  "J19|Pª BARC. ANGUERA D|EUROPA, C.E. C": [
    2,
    4
  ],
  "J19|VILA OLIMPICA CLUB ESP. C|BUFALA, C.F. C": [
    1,
    3
  ],
  "J19|TECNOFUTBOL C.F A|CATALONIA, U.B. C": [
    2,
    4
  ],
  "J20|Pª BARC. BARCINO, CE B|Pª BARC. ANGUERA D": [
    2,
    9
  ],
  "J20|EUROPA, C.E. C|CONGRÉS CLUB ESP. A": [
    5,
    2
  ],
  "J20|TURO PEIRA, C.C.D. A|SANT ANDREU, U.E D": [
    2,
    3
  ],
  "J20|POBLE NOU, AT. A|SARRIA, C.P. C": [
    2,
    2
  ],
  "J20|L'HOSPITALET, CENTRE ESPORTS E|VILA OLIMPICA CLUB ESP. C": [
    3,
    4
  ],
  "J20|BUFALA, C.F. C|MARTINENC, F.C. B": [
    2,
    3
  ],
  "J20|Pª BARC. CINC COPES B|TECNOFUTBOL C.F A": [
    2,
    2
  ],
  "J20|CATALONIA, U.B. C|ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B": [
    2,
    4
  ],
  "J21|Pª BARC. ANGUERA D|BUFALA, C.F. C": [
    2,
    2
  ],
  "J21|CONGRÉS CLUB ESP. A|Pª BARC. BARCINO, CE B": [
    11,
    1
  ],
  "J21|ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B|Pª BARC. CINC COPES B": [
    5,
    2
  ],
  "J21|SARRIA, C.P. C|EUROPA, C.E. C": [
    4,
    4
  ],
  "J21|MARTINENC, F.C. B|L'HOSPITALET, CENTRE ESPORTS E": [
    6,
    5
  ],
  "J21|SANT ANDREU, U.E D|CATALONIA, U.B. C": [
    1,
    2
  ],
  "J21|TECNOFUTBOL C.F A|POBLE NOU, AT. A": [
    3,
    4
  ],
  "J21|VILA OLIMPICA CLUB ESP. C|TURO PEIRA, C.C.D. A": [
    2,
    1
  ],
  "J22|CATALONIA, U.B. C|VILA OLIMPICA CLUB ESP. C": [
    3,
    2
  ],
  "J22|Pª BARC. BARCINO, CE B|EUROPA, C.E. C": [
    0,
    6
  ],
  "J22|TURO PEIRA, C.C.D. A|MARTINENC, F.C. B": [
    2,
    1
  ],
  "J22|POBLE NOU, AT. A|ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B": [
    1,
    1
  ],
  "J22|BUFALA, C.F. C|CONGRÉS CLUB ESP. A": [
    4,
    5
  ],
  "J22|Pª BARC. CINC COPES B|SANT ANDREU, U.E D": [
    2,
    7
  ],
  "J22|TECNOFUTBOL C.F A|SARRIA, C.P. C": [
    3,
    4
  ],
  "J22|L'HOSPITALET, CENTRE ESPORTS E|Pª BARC. ANGUERA D": [
    2,
    2
  ],
  "J23|Pª BARC. ANGUERA D|TURO PEIRA, C.C.D. A": [
    3,
    2
  ],
  "J23|CONGRÉS CLUB ESP. A|L'HOSPITALET, CENTRE ESPORTS E": [
    6,
    0
  ],
  "J23|VILA OLIMPICA CLUB ESP. C|Pª BARC. CINC COPES B": [
    6,
    5
  ],
  "J23|ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B|TECNOFUTBOL C.F A": [
    2,
    3
  ],
  "J23|SARRIA, C.P. C|Pª BARC. BARCINO, CE B": [
    3,
    4
  ],
  "J23|SANT ANDREU, U.E D|POBLE NOU, AT. A": [
    2,
    2
  ],
  "J23|EUROPA, C.E. C|BUFALA, C.F. C": [
    9,
    1
  ],
  "J23|MARTINENC, F.C. B|CATALONIA, U.B. C": [
    0,
    3
  ],
  "J24|L'HOSPITALET, CENTRE ESPORTS E|EUROPA, C.E. C": [
    1,
    5
  ],
  "J24|BUFALA, C.F. C|Pª BARC. BARCINO, CE B": [
    8,
    4
  ],
  "J24|POBLE NOU, AT. A|VILA OLIMPICA CLUB ESP. C": [
    7,
    4
  ],
  "J24|ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B|SARRIA, C.P. C": [
    3,
    4
  ],
  "J24|Pª BARC. CINC COPES B|MARTINENC, F.C. B": [
    0,
    7
  ],
  "J24|CATALONIA, U.B. C|Pª BARC. ANGUERA D": [
    0,
    1
  ],
  "J24|TURO PEIRA, C.C.D. A|CONGRÉS CLUB ESP. A": [
    2,
    1
  ],
  "J24|TECNOFUTBOL C.F A|SANT ANDREU, U.E D": [
    2,
    2
  ],
  "J25|Pª BARC. ANGUERA D|Pª BARC. CINC COPES B": [
    4,
    2
  ],
  "J25|EUROPA, C.E. C|TURO PEIRA, C.C.D. A": [
    6,
    1
  ],
  "J25|Pª BARC. BARCINO, CE B|L'HOSPITALET, CENTRE ESPORTS E": [
    3,
    4
  ],
  "J25|CONGRÉS CLUB ESP. A|CATALONIA, U.B. C": [
    3,
    4
  ],
  "J25|MARTINENC, F.C. B|POBLE NOU, AT. A": [
    6,
    1
  ],
  "J25|SANT ANDREU, U.E D|ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B": [
    2,
    3
  ],
  "J25|VILA OLIMPICA CLUB ESP. C|TECNOFUTBOL C.F A": [
    6,
    2
  ],
  "J25|SARRIA, C.P. C|BUFALA, C.F. C": [
    2,
    3
  ],
  "J26|POBLE NOU, AT. A|Pª BARC. ANGUERA D": [
    1,
    4
  ],
  "J26|ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B|VILA OLIMPICA CLUB ESP. C": [
    3,
    7
  ],
  "J26|SANT ANDREU, U.E D|SARRIA, C.P. C": [
    3,
    4
  ],
  "J26|CATALONIA, U.B. C|EUROPA, C.E. C": [
    1,
    9
  ],
  "J26|Pª BARC. CINC COPES B|CONGRÉS CLUB ESP. A": [
    3,
    10
  ],
  "J26|TURO PEIRA, C.C.D. A|Pª BARC. BARCINO, CE B": [
    5,
    0
  ],
  "J26|TECNOFUTBOL C.F A|MARTINENC, F.C. B": [
    4,
    3
  ],
  "J26|L'HOSPITALET, CENTRE ESPORTS E|BUFALA, C.F. C": [
    4,
    4
  ],
  "J27|Pª BARC. ANGUERA D|TECNOFUTBOL C.F A": [
    3,
    4
  ],
  "J27|SARRIA, C.P. C|L'HOSPITALET, CENTRE ESPORTS E": [
    4,
    1
  ],
  "J27|Pª BARC. BARCINO, CE B|CATALONIA, U.B. C": [
    0,
    4
  ],
  "J27|EUROPA, C.E. C|Pª BARC. CINC COPES B": [
    9,
    1
  ],
  "J27|CONGRÉS CLUB ESP. A|POBLE NOU, AT. A": [
    2,
    1
  ],
  "J27|BUFALA, C.F. C|TURO PEIRA, C.C.D. A": [
    3,
    3
  ],
  "J27|MARTINENC, F.C. B|ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B": [
    2,
    6
  ],
  "J27|VILA OLIMPICA CLUB ESP. C|SANT ANDREU, U.E D": [
    3,
    2
  ],
  "J28|Pª BARC. CINC COPES B|Pª BARC. BARCINO, CE B": [
    6,
    5
  ],
  "J28|POBLE NOU, AT. A|EUROPA, C.E. C": [
    2,
    7
  ],
  "J28|ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B|Pª BARC. ANGUERA D": [
    4,
    3
  ],
  "J28|SANT ANDREU, U.E D|MARTINENC, F.C. B": [
    1,
    1
  ],
  "J28|VILA OLIMPICA CLUB ESP. C|SARRIA, C.P. C": [
    5,
    3
  ],
  "J28|CATALONIA, U.B. C|BUFALA, C.F. C": [
    2,
    5
  ],
  "J28|TURO PEIRA, C.C.D. A|L'HOSPITALET, CENTRE ESPORTS E": [
    6,
    3
  ],
  "J28|TECNOFUTBOL C.F A|CONGRÉS CLUB ESP. A": [
    2,
    3
  ]
};

const ALL_FIXTURES = [
  {
    "round": "J1",
    "matches": [
      {
        "home": "POBLE NOU, AT. A",
        "away": "L'HOSPITALET, CENTRE ESPORTS E"
      },
      {
        "home": "ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B",
        "away": "Pª BARC. BARCINO, CE B"
      },
      {
        "home": "SARRIA, C.P. C",
        "away": "CATALONIA, U.B. C"
      },
      {
        "home": "SANT ANDREU, U.E D",
        "away": "EUROPA, C.E. C"
      },
      {
        "home": "MARTINENC, F.C. B",
        "away": "Pª BARC. ANGUERA D"
      },
      {
        "home": "Pª BARC. CINC COPES B",
        "away": "TURO PEIRA, C.C.D. A"
      },
      {
        "home": "TECNOFUTBOL C.F A",
        "away": "BUFALA, C.F. C"
      },
      {
        "home": "VILA OLIMPICA CLUB ESP. C",
        "away": "CONGRÉS CLUB ESP. A"
      }
    ]
  },
  {
    "round": "J2",
    "matches": [
      {
        "home": "Pª BARC. ANGUERA D",
        "away": "SARRIA, C.P. C"
      },
      {
        "home": "Pª BARC. BARCINO, CE B",
        "away": "SANT ANDREU, U.E D"
      },
      {
        "home": "TURO PEIRA, C.C.D. A",
        "away": "POBLE NOU, AT. A"
      },
      {
        "home": "EUROPA, C.E. C",
        "away": "VILA OLIMPICA CLUB ESP. C"
      },
      {
        "home": "CONGRÉS CLUB ESP. A",
        "away": "MARTINENC, F.C. B"
      },
      {
        "home": "BUFALA, C.F. C",
        "away": "ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B"
      },
      {
        "home": "CATALONIA, U.B. C",
        "away": "Pª BARC. CINC COPES B"
      },
      {
        "home": "L'HOSPITALET, CENTRE ESPORTS E",
        "away": "TECNOFUTBOL C.F A"
      }
    ]
  },
  {
    "round": "J3",
    "matches": [
      {
        "home": "Pª BARC. ANGUERA D",
        "away": "CONGRÉS CLUB ESP. A"
      },
      {
        "home": "POBLE NOU, AT. A",
        "away": "CATALONIA, U.B. C"
      },
      {
        "home": "ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B",
        "away": "L'HOSPITALET, CENTRE ESPORTS E"
      },
      {
        "home": "SARRIA, C.P. C",
        "away": "Pª BARC. CINC COPES B"
      },
      {
        "home": "VILA OLIMPICA CLUB ESP. C",
        "away": "Pª BARC. BARCINO, CE B"
      },
      {
        "home": "MARTINENC, F.C. B",
        "away": "EUROPA, C.E. C"
      },
      {
        "home": "TECNOFUTBOL C.F A",
        "away": "TURO PEIRA, C.C.D. A"
      },
      {
        "home": "SANT ANDREU, U.E D",
        "away": "BUFALA, C.F. C"
      }
    ]
  },
  {
    "round": "J4",
    "matches": [
      {
        "home": "EUROPA, C.E. C",
        "away": "Pª BARC. ANGUERA D"
      },
      {
        "home": "Pª BARC. BARCINO, CE B",
        "away": "MARTINENC, F.C. B"
      },
      {
        "home": "TURO PEIRA, C.C.D. A",
        "away": "ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B"
      },
      {
        "home": "CONGRÉS CLUB ESP. A",
        "away": "SARRIA, C.P. C"
      },
      {
        "home": "CATALONIA, U.B. C",
        "away": "TECNOFUTBOL C.F A"
      },
      {
        "home": "BUFALA, C.F. C",
        "away": "VILA OLIMPICA CLUB ESP. C"
      },
      {
        "home": "Pª BARC. CINC COPES B",
        "away": "POBLE NOU, AT. A"
      },
      {
        "home": "L'HOSPITALET, CENTRE ESPORTS E",
        "away": "SANT ANDREU, U.E D"
      }
    ]
  },
  {
    "round": "J5",
    "matches": [
      {
        "home": "Pª BARC. ANGUERA D",
        "away": "Pª BARC. BARCINO, CE B"
      },
      {
        "home": "VILA OLIMPICA CLUB ESP. C",
        "away": "L'HOSPITALET, CENTRE ESPORTS E"
      },
      {
        "home": "ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B",
        "away": "CATALONIA, U.B. C"
      },
      {
        "home": "SARRIA, C.P. C",
        "away": "POBLE NOU, AT. A"
      },
      {
        "home": "CONGRÉS CLUB ESP. A",
        "away": "EUROPA, C.E. C"
      },
      {
        "home": "SANT ANDREU, U.E D",
        "away": "TURO PEIRA, C.C.D. A"
      },
      {
        "home": "MARTINENC, F.C. B",
        "away": "BUFALA, C.F. C"
      },
      {
        "home": "TECNOFUTBOL C.F A",
        "away": "Pª BARC. CINC COPES B"
      }
    ]
  },
  {
    "round": "J6",
    "matches": [
      {
        "home": "Pª BARC. BARCINO, CE B",
        "away": "CONGRÉS CLUB ESP. A"
      },
      {
        "home": "Pª BARC. CINC COPES B",
        "away": "ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B"
      },
      {
        "home": "TURO PEIRA, C.C.D. A",
        "away": "VILA OLIMPICA CLUB ESP. C"
      },
      {
        "home": "POBLE NOU, AT. A",
        "away": "TECNOFUTBOL C.F A"
      },
      {
        "home": "EUROPA, C.E. C",
        "away": "SARRIA, C.P. C"
      },
      {
        "home": "BUFALA, C.F. C",
        "away": "Pª BARC. ANGUERA D"
      },
      {
        "home": "CATALONIA, U.B. C",
        "away": "SANT ANDREU, U.E D"
      },
      {
        "home": "L'HOSPITALET, CENTRE ESPORTS E",
        "away": "MARTINENC, F.C. B"
      }
    ]
  },
  {
    "round": "J7",
    "matches": [
      {
        "home": "Pª BARC. ANGUERA D",
        "away": "L'HOSPITALET, CENTRE ESPORTS E"
      },
      {
        "home": "EUROPA, C.E. C",
        "away": "Pª BARC. BARCINO, CE B"
      },
      {
        "home": "CONGRÉS CLUB ESP. A",
        "away": "BUFALA, C.F. C"
      },
      {
        "home": "ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B",
        "away": "POBLE NOU, AT. A"
      },
      {
        "home": "SARRIA, C.P. C",
        "away": "TECNOFUTBOL C.F A"
      },
      {
        "home": "SANT ANDREU, U.E D",
        "away": "Pª BARC. CINC COPES B"
      },
      {
        "home": "VILA OLIMPICA CLUB ESP. C",
        "away": "CATALONIA, U.B. C"
      },
      {
        "home": "MARTINENC, F.C. B",
        "away": "TURO PEIRA, C.C.D. A"
      }
    ]
  },
  {
    "round": "J8",
    "matches": [
      {
        "home": "Pª BARC. BARCINO, CE B",
        "away": "SARRIA, C.P. C"
      },
      {
        "home": "TURO PEIRA, C.C.D. A",
        "away": "Pª BARC. ANGUERA D"
      },
      {
        "home": "POBLE NOU, AT. A",
        "away": "SANT ANDREU, U.E D"
      },
      {
        "home": "TECNOFUTBOL C.F A",
        "away": "ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B"
      },
      {
        "home": "CATALONIA, U.B. C",
        "away": "MARTINENC, F.C. B"
      },
      {
        "home": "BUFALA, C.F. C",
        "away": "EUROPA, C.E. C"
      },
      {
        "home": "Pª BARC. CINC COPES B",
        "away": "VILA OLIMPICA CLUB ESP. C"
      },
      {
        "home": "L'HOSPITALET, CENTRE ESPORTS E",
        "away": "CONGRÉS CLUB ESP. A"
      }
    ]
  },
  {
    "round": "J9",
    "matches": [
      {
        "home": "MARTINENC, F.C. B",
        "away": "Pª BARC. CINC COPES B"
      },
      {
        "home": "Pª BARC. ANGUERA D",
        "away": "CATALONIA, U.B. C"
      },
      {
        "home": "Pª BARC. BARCINO, CE B",
        "away": "BUFALA, C.F. C"
      },
      {
        "home": "CONGRÉS CLUB ESP. A",
        "away": "TURO PEIRA, C.C.D. A"
      },
      {
        "home": "SANT ANDREU, U.E D",
        "away": "TECNOFUTBOL C.F A"
      },
      {
        "home": "SARRIA, C.P. C",
        "away": "ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B"
      },
      {
        "home": "EUROPA, C.E. C",
        "away": "L'HOSPITALET, CENTRE ESPORTS E"
      },
      {
        "home": "VILA OLIMPICA CLUB ESP. C",
        "away": "POBLE NOU, AT. A"
      }
    ]
  },
  {
    "round": "J10",
    "matches": [
      {
        "home": "ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B",
        "away": "SANT ANDREU, U.E D"
      },
      {
        "home": "POBLE NOU, AT. A",
        "away": "MARTINENC, F.C. B"
      },
      {
        "home": "CATALONIA, U.B. C",
        "away": "CONGRÉS CLUB ESP. A"
      },
      {
        "home": "Pª BARC. CINC COPES B",
        "away": "Pª BARC. ANGUERA D"
      },
      {
        "home": "TURO PEIRA, C.C.D. A",
        "away": "EUROPA, C.E. C"
      },
      {
        "home": "BUFALA, C.F. C",
        "away": "SARRIA, C.P. C"
      },
      {
        "home": "TECNOFUTBOL C.F A",
        "away": "VILA OLIMPICA CLUB ESP. C"
      },
      {
        "home": "L'HOSPITALET, CENTRE ESPORTS E",
        "away": "Pª BARC. BARCINO, CE B"
      }
    ]
  },
  {
    "round": "J11",
    "matches": [
      {
        "home": "MARTINENC, F.C. B",
        "away": "TECNOFUTBOL C.F A"
      },
      {
        "home": "Pª BARC. ANGUERA D",
        "away": "POBLE NOU, AT. A"
      },
      {
        "home": "Pª BARC. BARCINO, CE B",
        "away": "TURO PEIRA, C.C.D. A"
      },
      {
        "home": "VILA OLIMPICA CLUB ESP. C",
        "away": "ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B"
      },
      {
        "home": "EUROPA, C.E. C",
        "away": "CATALONIA, U.B. C"
      },
      {
        "home": "SARRIA, C.P. C",
        "away": "SANT ANDREU, U.E D"
      },
      {
        "home": "BUFALA, C.F. C",
        "away": "L'HOSPITALET, CENTRE ESPORTS E"
      },
      {
        "home": "CONGRÉS CLUB ESP. A",
        "away": "Pª BARC. CINC COPES B"
      }
    ]
  },
  {
    "round": "J12",
    "matches": [
      {
        "home": "TURO PEIRA, C.C.D. A",
        "away": "BUFALA, C.F. C"
      },
      {
        "home": "POBLE NOU, AT. A",
        "away": "CONGRÉS CLUB ESP. A"
      },
      {
        "home": "ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B",
        "away": "MARTINENC, F.C. B"
      },
      {
        "home": "L'HOSPITALET, CENTRE ESPORTS E",
        "away": "SARRIA, C.P. C"
      },
      {
        "home": "Pª BARC. CINC COPES B",
        "away": "EUROPA, C.E. C"
      },
      {
        "home": "SANT ANDREU, U.E D",
        "away": "VILA OLIMPICA CLUB ESP. C"
      },
      {
        "home": "TECNOFUTBOL C.F A",
        "away": "Pª BARC. ANGUERA D"
      },
      {
        "home": "CATALONIA, U.B. C",
        "away": "Pª BARC. BARCINO, CE B"
      }
    ]
  },
  {
    "round": "J13",
    "matches": [
      {
        "home": "Pª BARC. ANGUERA D",
        "away": "ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B"
      },
      {
        "home": "Pª BARC. BARCINO, CE B",
        "away": "Pª BARC. CINC COPES B"
      },
      {
        "home": "EUROPA, C.E. C",
        "away": "POBLE NOU, AT. A"
      },
      {
        "home": "CONGRÉS CLUB ESP. A",
        "away": "TECNOFUTBOL C.F A"
      },
      {
        "home": "BUFALA, C.F. C",
        "away": "CATALONIA, U.B. C"
      },
      {
        "home": "MARTINENC, F.C. B",
        "away": "SANT ANDREU, U.E D"
      },
      {
        "home": "SARRIA, C.P. C",
        "away": "VILA OLIMPICA CLUB ESP. C"
      },
      {
        "home": "L'HOSPITALET, CENTRE ESPORTS E",
        "away": "TURO PEIRA, C.C.D. A"
      }
    ]
  },
  {
    "round": "J14",
    "matches": [
      {
        "home": "Pª BARC. CINC COPES B",
        "away": "BUFALA, C.F. C"
      },
      {
        "home": "POBLE NOU, AT. A",
        "away": "Pª BARC. BARCINO, CE B"
      },
      {
        "home": "ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B",
        "away": "CONGRÉS CLUB ESP. A"
      },
      {
        "home": "SARRIA, C.P. C",
        "away": "TURO PEIRA, C.C.D. A"
      },
      {
        "home": "SANT ANDREU, U.E D",
        "away": "Pª BARC. ANGUERA D"
      },
      {
        "home": "CATALONIA, U.B. C",
        "away": "L'HOSPITALET, CENTRE ESPORTS E"
      },
      {
        "home": "VILA OLIMPICA CLUB ESP. C",
        "away": "MARTINENC, F.C. B"
      },
      {
        "home": "TECNOFUTBOL C.F A",
        "away": "EUROPA, C.E. C"
      }
    ]
  },
  {
    "round": "J15",
    "matches": [
      {
        "home": "Pª BARC. ANGUERA D",
        "away": "VILA OLIMPICA CLUB ESP. C"
      },
      {
        "home": "EUROPA, C.E. C",
        "away": "ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B"
      },
      {
        "home": "L'HOSPITALET, CENTRE ESPORTS E",
        "away": "Pª BARC. CINC COPES B"
      },
      {
        "home": "CONGRÉS CLUB ESP. A",
        "away": "SANT ANDREU, U.E D"
      },
      {
        "home": "MARTINENC, F.C. B",
        "away": "SARRIA, C.P. C"
      },
      {
        "home": "BUFALA, C.F. C",
        "away": "POBLE NOU, AT. A"
      },
      {
        "home": "TURO PEIRA, C.C.D. A",
        "away": "CATALONIA, U.B. C"
      },
      {
        "home": "Pª BARC. BARCINO, CE B",
        "away": "TECNOFUTBOL C.F A"
      }
    ]
  },
  {
    "round": "J16",
    "matches": [
      {
        "home": "Pª BARC. ANGUERA D",
        "away": "MARTINENC, F.C. B"
      },
      {
        "home": "Pª BARC. BARCINO, CE B",
        "away": "ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B"
      },
      {
        "home": "EUROPA, C.E. C",
        "away": "SANT ANDREU, U.E D"
      },
      {
        "home": "CONGRÉS CLUB ESP. A",
        "away": "VILA OLIMPICA CLUB ESP. C"
      },
      {
        "home": "CATALONIA, U.B. C",
        "away": "SARRIA, C.P. C"
      },
      {
        "home": "L'HOSPITALET, CENTRE ESPORTS E",
        "away": "POBLE NOU, AT. A"
      },
      {
        "home": "BUFALA, C.F. C",
        "away": "TECNOFUTBOL C.F A"
      },
      {
        "home": "TURO PEIRA, C.C.D. A",
        "away": "Pª BARC. CINC COPES B"
      }
    ]
  },
  {
    "round": "J17",
    "matches": [
      {
        "home": "MARTINENC, F.C. B",
        "away": "CONGRÉS CLUB ESP. A"
      },
      {
        "home": "Pª BARC. CINC COPES B",
        "away": "CATALONIA, U.B. C"
      },
      {
        "home": "VILA OLIMPICA CLUB ESP. C",
        "away": "EUROPA, C.E. C"
      },
      {
        "home": "SANT ANDREU, U.E D",
        "away": "Pª BARC. BARCINO, CE B"
      },
      {
        "home": "TECNOFUTBOL C.F A",
        "away": "L'HOSPITALET, CENTRE ESPORTS E"
      },
      {
        "home": "POBLE NOU, AT. A",
        "away": "TURO PEIRA, C.C.D. A"
      },
      {
        "home": "SARRIA, C.P. C",
        "away": "Pª BARC. ANGUERA D"
      },
      {
        "home": "ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B",
        "away": "BUFALA, C.F. C"
      }
    ]
  },
  {
    "round": "J18",
    "matches": [
      {
        "home": "Pª BARC. CINC COPES B",
        "away": "SARRIA, C.P. C"
      },
      {
        "home": "TURO PEIRA, C.C.D. A",
        "away": "TECNOFUTBOL C.F A"
      },
      {
        "home": "EUROPA, C.E. C",
        "away": "MARTINENC, F.C. B"
      },
      {
        "home": "CONGRÉS CLUB ESP. A",
        "away": "Pª BARC. ANGUERA D"
      },
      {
        "home": "L'HOSPITALET, CENTRE ESPORTS E",
        "away": "ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B"
      },
      {
        "home": "Pª BARC. BARCINO, CE B",
        "away": "VILA OLIMPICA CLUB ESP. C"
      },
      {
        "home": "BUFALA, C.F. C",
        "away": "SANT ANDREU, U.E D"
      },
      {
        "home": "CATALONIA, U.B. C",
        "away": "POBLE NOU, AT. A"
      }
    ]
  },
  {
    "round": "J19",
    "matches": [
      {
        "home": "MARTINENC, F.C. B",
        "away": "Pª BARC. BARCINO, CE B"
      },
      {
        "home": "SANT ANDREU, U.E D",
        "away": "L'HOSPITALET, CENTRE ESPORTS E"
      },
      {
        "home": "POBLE NOU, AT. A",
        "away": "Pª BARC. CINC COPES B"
      },
      {
        "home": "ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B",
        "away": "TURO PEIRA, C.C.D. A"
      },
      {
        "home": "SARRIA, C.P. C",
        "away": "CONGRÉS CLUB ESP. A"
      },
      {
        "home": "Pª BARC. ANGUERA D",
        "away": "EUROPA, C.E. C"
      },
      {
        "home": "VILA OLIMPICA CLUB ESP. C",
        "away": "BUFALA, C.F. C"
      },
      {
        "home": "TECNOFUTBOL C.F A",
        "away": "CATALONIA, U.B. C"
      }
    ]
  },
  {
    "round": "J20",
    "matches": [
      {
        "home": "Pª BARC. BARCINO, CE B",
        "away": "Pª BARC. ANGUERA D"
      },
      {
        "home": "EUROPA, C.E. C",
        "away": "CONGRÉS CLUB ESP. A"
      },
      {
        "home": "TURO PEIRA, C.C.D. A",
        "away": "SANT ANDREU, U.E D"
      },
      {
        "home": "POBLE NOU, AT. A",
        "away": "SARRIA, C.P. C"
      },
      {
        "home": "L'HOSPITALET, CENTRE ESPORTS E",
        "away": "VILA OLIMPICA CLUB ESP. C"
      },
      {
        "home": "BUFALA, C.F. C",
        "away": "MARTINENC, F.C. B"
      },
      {
        "home": "Pª BARC. CINC COPES B",
        "away": "TECNOFUTBOL C.F A"
      },
      {
        "home": "CATALONIA, U.B. C",
        "away": "ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B"
      }
    ]
  },
  {
    "round": "J21",
    "matches": [
      {
        "home": "Pª BARC. ANGUERA D",
        "away": "BUFALA, C.F. C"
      },
      {
        "home": "CONGRÉS CLUB ESP. A",
        "away": "Pª BARC. BARCINO, CE B"
      },
      {
        "home": "ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B",
        "away": "Pª BARC. CINC COPES B"
      },
      {
        "home": "SARRIA, C.P. C",
        "away": "EUROPA, C.E. C"
      },
      {
        "home": "MARTINENC, F.C. B",
        "away": "L'HOSPITALET, CENTRE ESPORTS E"
      },
      {
        "home": "SANT ANDREU, U.E D",
        "away": "CATALONIA, U.B. C"
      },
      {
        "home": "TECNOFUTBOL C.F A",
        "away": "POBLE NOU, AT. A"
      },
      {
        "home": "VILA OLIMPICA CLUB ESP. C",
        "away": "TURO PEIRA, C.C.D. A"
      }
    ]
  },
  {
    "round": "J22",
    "matches": [
      {
        "home": "CATALONIA, U.B. C",
        "away": "VILA OLIMPICA CLUB ESP. C"
      },
      {
        "home": "Pª BARC. BARCINO, CE B",
        "away": "EUROPA, C.E. C"
      },
      {
        "home": "TURO PEIRA, C.C.D. A",
        "away": "MARTINENC, F.C. B"
      },
      {
        "home": "POBLE NOU, AT. A",
        "away": "ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B"
      },
      {
        "home": "BUFALA, C.F. C",
        "away": "CONGRÉS CLUB ESP. A"
      },
      {
        "home": "Pª BARC. CINC COPES B",
        "away": "SANT ANDREU, U.E D"
      },
      {
        "home": "TECNOFUTBOL C.F A",
        "away": "SARRIA, C.P. C"
      },
      {
        "home": "L'HOSPITALET, CENTRE ESPORTS E",
        "away": "Pª BARC. ANGUERA D"
      }
    ]
  },
  {
    "round": "J23",
    "matches": [
      {
        "home": "Pª BARC. ANGUERA D",
        "away": "TURO PEIRA, C.C.D. A"
      },
      {
        "home": "CONGRÉS CLUB ESP. A",
        "away": "L'HOSPITALET, CENTRE ESPORTS E"
      },
      {
        "home": "VILA OLIMPICA CLUB ESP. C",
        "away": "Pª BARC. CINC COPES B"
      },
      {
        "home": "ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B",
        "away": "TECNOFUTBOL C.F A"
      },
      {
        "home": "SARRIA, C.P. C",
        "away": "Pª BARC. BARCINO, CE B"
      },
      {
        "home": "SANT ANDREU, U.E D",
        "away": "POBLE NOU, AT. A"
      },
      {
        "home": "EUROPA, C.E. C",
        "away": "BUFALA, C.F. C"
      },
      {
        "home": "MARTINENC, F.C. B",
        "away": "CATALONIA, U.B. C"
      }
    ]
  },
  {
    "round": "J24",
    "matches": [
      {
        "home": "L'HOSPITALET, CENTRE ESPORTS E",
        "away": "EUROPA, C.E. C"
      },
      {
        "home": "BUFALA, C.F. C",
        "away": "Pª BARC. BARCINO, CE B"
      },
      {
        "home": "POBLE NOU, AT. A",
        "away": "VILA OLIMPICA CLUB ESP. C"
      },
      {
        "home": "ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B",
        "away": "SARRIA, C.P. C"
      },
      {
        "home": "Pª BARC. CINC COPES B",
        "away": "MARTINENC, F.C. B"
      },
      {
        "home": "CATALONIA, U.B. C",
        "away": "Pª BARC. ANGUERA D"
      },
      {
        "home": "TURO PEIRA, C.C.D. A",
        "away": "CONGRÉS CLUB ESP. A"
      },
      {
        "home": "TECNOFUTBOL C.F A",
        "away": "SANT ANDREU, U.E D"
      }
    ]
  },
  {
    "round": "J25",
    "matches": [
      {
        "home": "Pª BARC. ANGUERA D",
        "away": "Pª BARC. CINC COPES B"
      },
      {
        "home": "EUROPA, C.E. C",
        "away": "TURO PEIRA, C.C.D. A"
      },
      {
        "home": "Pª BARC. BARCINO, CE B",
        "away": "L'HOSPITALET, CENTRE ESPORTS E"
      },
      {
        "home": "CONGRÉS CLUB ESP. A",
        "away": "CATALONIA, U.B. C"
      },
      {
        "home": "MARTINENC, F.C. B",
        "away": "POBLE NOU, AT. A"
      },
      {
        "home": "SANT ANDREU, U.E D",
        "away": "ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B"
      },
      {
        "home": "VILA OLIMPICA CLUB ESP. C",
        "away": "TECNOFUTBOL C.F A"
      },
      {
        "home": "SARRIA, C.P. C",
        "away": "BUFALA, C.F. C"
      }
    ]
  },
  {
    "round": "J26",
    "matches": [
      {
        "home": "POBLE NOU, AT. A",
        "away": "Pª BARC. ANGUERA D"
      },
      {
        "home": "ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B",
        "away": "VILA OLIMPICA CLUB ESP. C"
      },
      {
        "home": "SANT ANDREU, U.E D",
        "away": "SARRIA, C.P. C"
      },
      {
        "home": "CATALONIA, U.B. C",
        "away": "EUROPA, C.E. C"
      },
      {
        "home": "Pª BARC. CINC COPES B",
        "away": "CONGRÉS CLUB ESP. A"
      },
      {
        "home": "TURO PEIRA, C.C.D. A",
        "away": "Pª BARC. BARCINO, CE B"
      },
      {
        "home": "TECNOFUTBOL C.F A",
        "away": "MARTINENC, F.C. B"
      },
      {
        "home": "L'HOSPITALET, CENTRE ESPORTS E",
        "away": "BUFALA, C.F. C"
      }
    ]
  },
  {
    "round": "J27",
    "matches": [
      {
        "home": "Pª BARC. ANGUERA D",
        "away": "TECNOFUTBOL C.F A"
      },
      {
        "home": "SARRIA, C.P. C",
        "away": "L'HOSPITALET, CENTRE ESPORTS E"
      },
      {
        "home": "Pª BARC. BARCINO, CE B",
        "away": "CATALONIA, U.B. C"
      },
      {
        "home": "EUROPA, C.E. C",
        "away": "Pª BARC. CINC COPES B"
      },
      {
        "home": "CONGRÉS CLUB ESP. A",
        "away": "POBLE NOU, AT. A"
      },
      {
        "home": "BUFALA, C.F. C",
        "away": "TURO PEIRA, C.C.D. A"
      },
      {
        "home": "MARTINENC, F.C. B",
        "away": "ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B"
      },
      {
        "home": "VILA OLIMPICA CLUB ESP. C",
        "away": "SANT ANDREU, U.E D"
      }
    ]
  },
  {
    "round": "J28",
    "matches": [
      {
        "home": "Pª BARC. CINC COPES B",
        "away": "Pª BARC. BARCINO, CE B"
      },
      {
        "home": "POBLE NOU, AT. A",
        "away": "EUROPA, C.E. C"
      },
      {
        "home": "ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B",
        "away": "Pª BARC. ANGUERA D"
      },
      {
        "home": "SANT ANDREU, U.E D",
        "away": "MARTINENC, F.C. B"
      },
      {
        "home": "VILA OLIMPICA CLUB ESP. C",
        "away": "SARRIA, C.P. C"
      },
      {
        "home": "CATALONIA, U.B. C",
        "away": "BUFALA, C.F. C"
      },
      {
        "home": "TURO PEIRA, C.C.D. A",
        "away": "L'HOSPITALET, CENTRE ESPORTS E"
      },
      {
        "home": "TECNOFUTBOL C.F A",
        "away": "CONGRÉS CLUB ESP. A"
      }
    ]
  },
  {
    "round": "J29",
    "matches": [
      {
        "home": "Pª BARC. ANGUERA D",
        "away": "SANT ANDREU, U.E D"
      },
      {
        "home": "Pª BARC. BARCINO, CE B",
        "away": "POBLE NOU, AT. A"
      },
      {
        "home": "EUROPA, C.E. C",
        "away": "TECNOFUTBOL C.F A"
      },
      {
        "home": "TURO PEIRA, C.C.D. A",
        "away": "SARRIA, C.P. C"
      },
      {
        "home": "CONGRÉS CLUB ESP. A",
        "away": "ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B"
      },
      {
        "home": "MARTINENC, F.C. B",
        "away": "VILA OLIMPICA CLUB ESP. C"
      },
      {
        "home": "BUFALA, C.F. C",
        "away": "Pª BARC. CINC COPES B"
      },
      {
        "home": "L'HOSPITALET, CENTRE ESPORTS E",
        "away": "CATALONIA, U.B. C"
      }
    ]
  },
  {
    "round": "J30",
    "matches": [
      {
        "home": "VILA OLIMPICA CLUB ESP. C",
        "away": "Pª BARC. ANGUERA D"
      },
      {
        "home": "POBLE NOU, AT. A",
        "away": "BUFALA, C.F. C"
      },
      {
        "home": "ESCOLA DE FUTBOL STOITCHKOV-RACING SARRIA B",
        "away": "EUROPA, C.E. C"
      },
      {
        "home": "SARRIA, C.P. C",
        "away": "MARTINENC, F.C. B"
      },
      {
        "home": "TECNOFUTBOL C.F A",
        "away": "Pª BARC. BARCINO, CE B"
      },
      {
        "home": "Pª BARC. CINC COPES B",
        "away": "L'HOSPITALET, CENTRE ESPORTS E"
      },
      {
        "home": "SANT ANDREU, U.E D",
        "away": "CONGRÉS CLUB ESP. A"
      },
      {
        "home": "CATALONIA, U.B. C",
        "away": "TURO PEIRA, C.C.D. A"
      }
    ]
  }
];

const PENDING_ROUNDS = new Set(["J29", "J30"]);

// Teams shown in the relegation probability table
const RELEGATION_WATCH = new Set([
  "SARRIA, C.P. C",
  "SANT ANDREU, U.E D",
  "VILA OLIMPICA CLUB ESP. C",
  "TECNOFUTBOL C.F A",
  "L'HOSPITALET, CENTRE ESPORTS E",
  "BUFALA, C.F. C",
  "POBLE NOU, AT. A",
  "TURO PEIRA, C.C.D. A",
  "Pª BARC. CINC COPES B",
  "Pª BARC. BARCINO, CE B"
]);

const state = { results: new Map() };
for (const [k, v] of Object.entries(OFFICIAL_RESULTS)) state.results.set(k, [...v]);

// ── DOM ──────────────────────────────────────────────────────────────────────
const fixturesRoot  = document.getElementById("fixtures-root");
const standingsBody = document.querySelector("#standings-table tbody");
const tiebreakRoot  = document.getElementById("tiebreak-root");
const probBody      = document.querySelector("#prob-table tbody");
const simCountInput = document.getElementById("sim-count");

// ── CORE HELPERS ─────────────────────────────────────────────────────────────
function keyFor(round, home, away) { return round + "|" + home + "|" + away; }
function sign(n) { return (n >= 0 ? "+" : "") + n; }
function parseScore(v) {
  const n = Number.parseInt(v, 10);
  return (v !== "" && Number.isFinite(n) && n >= 0) ? n : null;
}
function pct(n, total) { return (n / total * 100).toFixed(1) + "%"; }

function newRow(team) {
  return { team, pj: 0, pg: 0, pe: 0, pp: 0, gf: 0, ga: 0, dg: 0, pts: 0 };
}

function applyResult(table, home, away, hg, ag) {
  const h = table[home], a = table[away];
  h.pj++; a.pj++;
  h.gf += hg; h.ga += ag; h.dg = h.gf - h.ga;
  a.gf += ag; a.ga += hg; a.dg = a.gf - a.ga;
  if      (hg > ag) { h.pg++; a.pp++; h.pts += 3; }
  else if (hg < ag) { a.pg++; h.pp++; a.pts += 3; }
  else              { h.pe++; a.pe++; h.pts++;     a.pts++; }
}

// ── PRECOMPUTED STRUCTURES (built once, reused every simulation) ──────────────

// Base standings after official results (J1-J28)
const BASE_TABLE = (() => {
  const t = {};
  for (const tm of TEAMS) t[tm] = newRow(tm);
  for (const [k, v] of Object.entries(OFFICIAL_RESULTS)) {
    const parts = k.split("|");
    applyResult(t, parts[1], parts[2], v[0], v[1]);
  }
  return t;
})();

// H2H stats from official results, indexed [teamA][teamB]
const H2H_BASE = (() => {
  const b = {};
  for (const t of TEAMS) { b[t] = {}; for (const u of TEAMS) b[t][u] = { pts: 0, gf: 0, ga: 0 }; }
  for (const [k, v] of Object.entries(OFFICIAL_RESULTS)) {
    const parts = k.split("|");
    const home = parts[1], away = parts[2], hg = v[0], ag = v[1];
    b[home][away].gf += hg; b[home][away].ga += ag;
    b[away][home].gf += ag; b[away][home].ga += hg;
    if      (hg > ag) b[home][away].pts += 3;
    else if (hg < ag) b[away][home].pts += 3;
    else { b[home][away].pts++; b[away][home].pts++; }
  }
  return b;
})();

// Flat list of all pending match objects
const PENDING_LIST = ALL_FIXTURES
  .filter(r => PENDING_ROUNDS.has(r.round))
  .flatMap(r => r.matches.map(m => ({ home: m.home, away: m.away, key: keyFor(r.round, m.home, m.away) })));

// ── H2H COMPUTATION ──────────────────────────────────────────────────────────

// Full H2H over all fixtures (used for the live display tiebreak panel)
function computeH2H(groupNames, resultMap) {
  const inGroup = new Set(groupNames);
  const mini = {};
  for (const t of groupNames) mini[t] = { pts: 0, gf: 0, ga: 0, dg: 0 };
  for (const round of ALL_FIXTURES) {
    for (const m of round.matches) {
      if (!inGroup.has(m.home) || !inGroup.has(m.away)) continue;
      const score = resultMap.get(keyFor(round.round, m.home, m.away));
      if (!score) continue;
      const [hg, ag] = score;
      mini[m.home].gf += hg; mini[m.home].ga += ag;
      mini[m.away].gf += ag; mini[m.away].ga += hg;
      if      (hg > ag) mini[m.home].pts += 3;
      else if (hg < ag) mini[m.away].pts += 3;
      else { mini[m.home].pts++; mini[m.away].pts++; }
    }
  }
  for (const t of groupNames) mini[t].dg = mini[t].gf - mini[t].ga;
  return mini;
}

// Fast H2H using precomputed base + only pending matches (used inside simulation)
function computeH2HSim(groupNames, pendingMap) {
  const inGroup = new Set(groupNames);
  const mini = {};
  for (const t of groupNames) {
    let pts = 0, gf = 0, ga = 0;
    for (const u of groupNames) {
      if (u === t) continue;
      const b = H2H_BASE[t][u];
      pts += b.pts; gf += b.gf; ga += b.ga;
    }
    mini[t] = { pts, gf, ga, dg: gf - ga };
  }
  for (const m of PENDING_LIST) {
    if (!inGroup.has(m.home) || !inGroup.has(m.away)) continue;
    const score = pendingMap.get(m.key);
    if (!score) continue;
    const [hg, ag] = score;
    mini[m.home].gf += hg; mini[m.home].ga += ag;
    mini[m.away].gf += ag; mini[m.away].ga += hg;
    if      (hg > ag) mini[m.home].pts += 3;
    else if (hg < ag) mini[m.away].pts += 3;
    else { mini[m.home].pts++; mini[m.away].pts++; }
    for (const t of [m.home, m.away]) mini[t].dg = mini[t].gf - mini[t].ga;
  }
  return mini;
}

// ── SORTING ───────────────────────────────────────────────────────────────────

function sortComparator(a, b, h2h) {
  return (h2h[b.team].pts - h2h[a.team].pts) ||
         (h2h[b.team].dg  - h2h[a.team].dg)  ||
         (b.dg - a.dg) || (b.gf - a.gf) ||
         a.team.localeCompare(b.team);
}

function criterionLabel(group, h2h) {
  if (!group.every(r => r.pts          === group[0].pts))          return "Punts";
  if (!group.every(r => h2h[r.team].pts === h2h[group[0].team].pts)) return "Enfrontaments directes: punts";
  if (!group.every(r => h2h[r.team].dg  === h2h[group[0].team].dg))  return "Enfrontaments directes: dif. gols";
  if (!group.every(r => r.dg           === group[0].dg))           return "Diferència de gols general";
  if (!group.every(r => r.gf           === group[0].gf))           return "Gols a favor";
  return "S'apliquen altres criteris";
}

// Full sort with tiebreak details (for display)
function sortStandings(rows, resultMap, details) {
  const ordered = [...rows].sort((a, b) => b.pts - a.pts || a.team.localeCompare(b.team));
  const tieGroups = [];
  let i = 0;
  while (i < ordered.length) {
    let j = i + 1;
    while (j < ordered.length && ordered[j].pts === ordered[i].pts) j++;
    if (j - i > 1) {
      const group = ordered.slice(i, j);
      const h2h   = computeH2H(group.map(r => r.team), resultMap);
      if (details) tieGroups.push({
        teams: group.map(r => ({ team: r.team, pts: r.pts, dg: r.dg, gf: r.gf,
          h2hPts: h2h[r.team].pts, h2hDg: h2h[r.team].dg, h2hGf: h2h[r.team].gf })),
        order: group.map(r => r.team),
        label: criterionLabel(group, h2h)
      });
      group.sort((a, b) => sortComparator(a, b, h2h));
      ordered.splice(i, group.length, ...group);
    }
    i = j;
  }
  return { rows: ordered, tieGroups };
}

// Fast sort without details (for simulation — uses precomputed H2H)
function sortStandingsSim(rows, pendingMap) {
  rows.sort((a, b) => b.pts - a.pts || a.team.localeCompare(b.team));
  let i = 0;
  while (i < rows.length) {
    let j = i + 1;
    while (j < rows.length && rows[j].pts === rows[i].pts) j++;
    if (j - i > 1) {
      const group = rows.slice(i, j);
      const h2h   = computeH2HSim(group.map(r => r.team), pendingMap);
      group.sort((a, b) => sortComparator(a, b, h2h));
      rows.splice(i, group.length, ...group);
    }
    i = j;
  }
  return rows;
}

// ── STANDINGS COMPUTATION ────────────────────────────────────────────────────

// Full computation (for live display — called once per user action)
function computeStandings(resultMap, details) {
  const table = {};
  for (const t of TEAMS) table[t] = newRow(t);
  for (const round of ALL_FIXTURES) {
    for (const m of round.matches) {
      const score = resultMap.get(keyFor(round.round, m.home, m.away));
      if (score) applyResult(table, m.home, m.away, score[0], score[1]);
    }
  }
  return sortStandings(Object.values(table), resultMap, details);
}

// Fast simulation computation — starts from precomputed BASE_TABLE
function computeStandingsSim(pendingMap) {
  const table = {};
  for (const t of TEAMS) table[t] = { ...BASE_TABLE[t] };
  for (const m of PENDING_LIST) {
    const score = pendingMap.get(m.key);
    if (score) applyResult(table, m.home, m.away, score[0], score[1]);
  }
  return sortStandingsSim(Object.values(table), pendingMap);
}

// ── RENDER STANDINGS ─────────────────────────────────────────────────────────

function renderStandings() {
  const { rows, tieGroups } = computeStandings(state.results, true);
  standingsBody.innerHTML = "";
  rows.forEach((row, idx) => {
    const tr = document.createElement("tr");
    if (row.team === "VILA OLIMPICA CLUB ESP. C") tr.classList.add("highlight");
    tr.innerHTML =
      "<td class='num'>" + (idx + 1)      + "</td>" +
      "<td>"              + row.team        + "</td>" +
      "<td class='num'>" + row.pj          + "</td>" +
      "<td class='num'>" + row.pg          + "</td>" +
      "<td class='num'>" + row.pe          + "</td>" +
      "<td class='num'>" + row.pp          + "</td>" +
      "<td class='num'>" + row.gf          + "</td>" +
      "<td class='num'>" + row.ga          + "</td>" +
      "<td class='num'>" + sign(row.dg)    + "</td>" +
      "<td class='num'><strong>" + row.pts + "</strong></td>";
    standingsBody.appendChild(tr);
  });
  renderTieBreaks(tieGroups);
}

// ── RENDER TIEBREAKS ─────────────────────────────────────────────────────────

function renderTieBreaks(tieGroups) {
  tiebreakRoot.innerHTML = "";
  if (!tieGroups.length) {
    const p = document.createElement("p");
    p.className = "hint";
    p.textContent = "Ara mateix no hi ha equips empatats a punts.";
    tiebreakRoot.appendChild(p);
    return;
  }
  tieGroups.forEach((g, idx) => {
    const card = document.createElement("article");
    card.className = "tiebreak-card";
    card.innerHTML =
      "<h3>Empat " + (idx + 1) + ": " + g.teams.length + " equips</h3>" +
      "<p class='hint'>Ordre: " + g.order.join(" > ") + "</p>" +
      "<p class='hint'>Criteri: " + g.label + "</p>";
    const wrap = document.createElement("div");
    wrap.className = "table-wrap";
    const tbl = document.createElement("table");
    tbl.innerHTML =
      "<thead><tr>" +
      "<th>Equip</th><th class='num'>Pts</th>" +
      "<th class='num'>DG gen.</th><th class='num'>GF gen.</th>" +
      "<th class='num'>Pts dir.</th><th class='num'>DG dir.</th><th class='num'>GF dir.</th>" +
      "</tr></thead>";
    const tbody = document.createElement("tbody");
    g.teams.forEach(t => {
      const tr = document.createElement("tr");
      tr.innerHTML =
        "<td>"             + t.team            + "</td>" +
        "<td class='num'>" + t.pts             + "</td>" +
        "<td class='num'>" + sign(t.dg)        + "</td>" +
        "<td class='num'>" + t.gf              + "</td>" +
        "<td class='num'>" + t.h2hPts          + "</td>" +
        "<td class='num'>" + sign(t.h2hDg)     + "</td>" +
        "<td class='num'>" + t.h2hGf           + "</td>";
      tbody.appendChild(tr);
    });
    tbl.appendChild(tbody);
    wrap.appendChild(tbl);
    card.appendChild(wrap);
    tiebreakRoot.appendChild(card);
  });
}

// ── RENDER FIXTURES ──────────────────────────────────────────────────────────

function renderFixtures() {
  fixturesRoot.innerHTML = "";
  for (const round of ALL_FIXTURES) {
    if (!PENDING_ROUNDS.has(round.round)) continue;
    const card = document.createElement("article");
    card.className = "fixture-card";
    const title = document.createElement("h3");
    title.textContent = round.round.replace("J", "Jornada ");
    card.appendChild(title);
    for (const match of round.matches) {
      const k   = keyFor(round.round, match.home, match.away);
      const val = state.results.get(k);
      const row = document.createElement("div");
      row.className = "fixture-row pending";

      const homeEl = document.createElement("div");
      homeEl.className  = "team-home";
      homeEl.textContent = match.home;

      const box    = document.createElement("div");
      box.className = "score-box";
      const inHome = document.createElement("input");
      inHome.type = "number"; inHome.min = "0"; inHome.step = "1";
      inHome.value = val ? String(val[0]) : "";
      const dash   = document.createElement("span");
      dash.textContent = "-";
      const inAway = document.createElement("input");
      inAway.type = "number"; inAway.min = "0"; inAway.step = "1";
      inAway.value = val ? String(val[1]) : "";

      const awayEl = document.createElement("div");
      awayEl.className   = "team-away";
      awayEl.textContent = match.away;

      const quick = document.createElement("div");
      quick.className = "quick-picks";
      let btn1, btnX, btn2;

      const syncActive = () => {
        btn1.classList.remove("active"); btnX.classList.remove("active"); btn2.classList.remove("active");
        const hg = parseScore(inHome.value), ag = parseScore(inAway.value);
        if (hg === null || ag === null) return;
        if      (hg > ag) btn1.classList.add("active");
        else if (hg < ag) btn2.classList.add("active");
        else              btnX.classList.add("active");
      };

      const update = () => {
        const hg = parseScore(inHome.value), ag = parseScore(inAway.value);
        if (hg === null || ag === null) state.results.delete(k);
        else state.results.set(k, [hg, ag]);
        syncActive();
        renderStandings();
        renderProbabilities();
      };

      inHome.addEventListener("input", update);
      inAway.addEventListener("input", update);

      btn1 = document.createElement("button"); btn1.type = "button"; btn1.className = "quick-pick-btn"; btn1.textContent = "1";
      btn1.addEventListener("click", () => { inHome.value = "1"; inAway.value = "0"; update(); });
      btnX = document.createElement("button"); btnX.type = "button"; btnX.className = "quick-pick-btn"; btnX.textContent = "X";
      btnX.addEventListener("click", () => { inHome.value = "0"; inAway.value = "0"; update(); });
      btn2 = document.createElement("button"); btn2.type = "button"; btn2.className = "quick-pick-btn"; btn2.textContent = "2";
      btn2.addEventListener("click", () => { inHome.value = "0"; inAway.value = "1"; update(); });

      syncActive();
      quick.append(btn1, btnX, btn2);
      box.append(inHome, dash, inAway);
      row.append(homeEl, box, awayEl, quick);
      card.appendChild(row);
    }
    fixturesRoot.appendChild(card);
  }
}

// ── SIMULATION ───────────────────────────────────────────────────────────────

const NEUTRAL_LAMBDA = 2.3;

function poissonSample(lambda) {
  const L = Math.exp(-lambda);
  let k = 0, p = 1;
  do { k++; p *= Math.random(); } while (p > L);
  return k - 1;
}

function unplayedPending() {
  return PENDING_LIST.filter(m => !state.results.has(m.key));
}

function runSimulation(iterations) {
  const unplayed = unplayedPending();
  const counters = {};
  for (const t of TEAMS) counters[t] = 0;

  for (let i = 0; i < iterations; i++) {
    const pendingMap = new Map(
      PENDING_LIST
        .map(m => [m.key, state.results.get(m.key) || null])
        .filter(([, v]) => v)
    );
    for (const m of unplayed) {
      pendingMap.set(m.key, [poissonSample(NEUTRAL_LAMBDA), poissonSample(NEUTRAL_LAMBDA)]);
    }
    const ranked = computeStandingsSim(pendingMap);
    const n = ranked.length;
    ranked.forEach((r, pos) => { if (pos >= n - 4) counters[r.team]++; });
  }
  return counters;
}

function renderProbabilities() {
  const iters = Math.max(1000, Math.min(100000, Number.parseInt(simCountInput.value, 10) || 10000));
  const counters = runSimulation(iters);
  const order = computeStandings(state.results, false).rows.map(r => r.team);
  probBody.innerHTML = "";
  let any = false;
  for (const team of order) {
    if (!RELEGATION_WATCH.has(team) || counters[team] === 0) continue;
    any = true;
    const tr = document.createElement("tr");
    if (team === "VILA OLIMPICA CLUB ESP. C") tr.classList.add("highlight");
    tr.innerHTML =
      "<td>" + team + "</td>" +
      "<td class='num'>" + pct(counters[team], iters) + "</td>";
    probBody.appendChild(tr);
  }
  if (!any) {
    const tr = document.createElement("tr");
    tr.innerHTML = "<td colspan='2' class='hint'>Cap equip rellevant té opcions de descens.</td>";
    probBody.appendChild(tr);
  }
}

// ── EVENT LISTENERS ──────────────────────────────────────────────────────────

document.getElementById("reset-official").addEventListener("click", () => {
  state.results.clear();
  for (const [k, v] of Object.entries(OFFICIAL_RESULTS)) state.results.set(k, [...v]);
  renderFixtures();
  renderStandings();
  renderProbabilities();
});

document.getElementById("clear-pending").addEventListener("click", () => {
  const keep = new Map();
  for (const k of Object.keys(OFFICIAL_RESULTS)) {
    const cur = state.results.get(k);
    if (cur) keep.set(k, [...cur]);
  }
  state.results = keep;
  renderFixtures();
  renderStandings();
  renderProbabilities();
});

document.getElementById("run-sim").addEventListener("click", renderProbabilities);

// ── INIT ─────────────────────────────────────────────────────────────────────
renderFixtures();
renderStandings();
renderProbabilities();
