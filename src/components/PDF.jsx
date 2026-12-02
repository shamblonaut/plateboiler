import {
  Page,
  Text,
  View,
  Image,
  Document,
  StyleSheet,
  Font,
} from "@react-pdf/renderer";

Font.registerHyphenationCallback((word) => [word]);

const styles = StyleSheet.create({
  page: {
    padding: 31,
    backgroundColor: "#FFFFFF",
    fontFamily: "Times-Roman",
  },
  borderOuter: {
    flex: 1,
    borderWidth: 3.5,
    borderColor: "#000000",
    padding: 0.5,
  },
  borderInner: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#000000",
    paddingTop: 64,
    paddingBottom: 40,
    paddingHorizontal: 42,
  },
  section: {
    width: "100%",
  },
  titleBold: {
    fontSize: 20,
    textAlign: "center",
    fontFamily: "Times-Bold",
    fontWeight: "bold",
    marginBottom: 24,
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
  },
  subtitleSpaced: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 10,
  },
  subtitleBold: {
    fontSize: 16,
    textAlign: "center",
    fontFamily: "Times-Bold",
    fontWeight: "bold",
    marginBottom: 10,
  },
  largeBoldSpaced: {
    fontSize: 18,
    textAlign: "center",
    fontFamily: "Times-Bold",
    fontWeight: "bold",
    marginBottom: 16,
  },
  headingCenter: {
    fontSize: 14,
    textAlign: "center",
    fontFamily: "Times-Bold",
    fontWeight: "bold",
    marginBottom: 24,
  },
  text: {
    fontSize: 12,
    textAlign: "left",
    lineHeight: 1.5,
  },
  textBold: {
    fontSize: 12,
    fontFamily: "Times-Bold",
    fontWeight: "bold",
  },
  textRight: {
    fontSize: 12,
    textAlign: "right",
    marginTop: 32,
  },
  textRightBold: {
    fontSize: 12,
    textAlign: "right",
    fontFamily: "Times-Bold",
    fontWeight: "bold",
    marginTop: 32,
  },
  textBlock: {
    fontSize: 12,
    textAlign: "justify",
    lineHeight: 1.75,
    marginTop: 4,
    marginBottom: 4,
  },
  certificateTextBlock: {
    fontSize: 14,
    textAlign: "justify",
    lineHeight: 1.75,
    marginTop: 4,
    marginBottom: 4,
  },
  certificateTextBold: {
    fontSize: 14,
    fontFamily: "Times-Bold",
    fontWeight: "bold",
  },
  image: {
    width: 356,
    height: 118,
    alignSelf: "center",
    marginTop: 36,
    marginBottom: 24,
  },
  list: {
    marginTop: 4,
    marginBottom: 4,
    width: "100%",
  },
  listItem: {
    marginLeft: 28,
    marginBottom: 10,
    display: "flex",
    flexDirection: "row",
  },
  listNumber: {
    width: 24,
    textAlign: "left",
    marginRight: 12,
    fontSize: 12,
    lineHeight: 1.75,
  },
  listText: {
    fontSize: 12,
    textAlign: "justify",
    lineHeight: 1.75,
    flex: 1,
  },
  stretchedLine: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
});

const StretchedLine = ({ children, style }) => (
  <View style={styles.stretchedLine}>
    {children.split(" ").map((word, index) => (
      <Text key={index} style={style}>
        {word}
      </Text>
    ))}
  </View>
);

const BorderedPage = ({ children }) => (
  <Page size="A4" style={styles.page}>
    <View style={styles.borderOuter}>
      <View style={styles.borderInner}>{children}</View>
    </View>
  </Page>
);

const PDF = ({
  studentName,
  grade,
  projectName,
  subject,
  teacher,
  month,
  year,
}) => {
  const isPractical = subject.includes(" (Practical)");
  const cleanSubject = subject.replace(" (Practical)", "");

  return (
    <Document>
      <BorderedPage>
        <View style={[styles.section, { marginTop: 12 }]}>
          <Text style={[styles.titleBold, { marginBottom: 40 }]}>
            {isPractical ? "PRACTICAL RECORD" : projectName}
          </Text>
          <Text style={styles.titleBold}>
            {isPractical ? cleanSubject.toUpperCase() : "PROJECT REPORT"}
          </Text>
          <Text style={styles.subtitleSpaced}>Submitted by</Text>
          <Text style={styles.subtitleSpaced}>{studentName.toUpperCase()}</Text>
          <Text
            style={[
              styles.subtitle,
              { textAlign: "left", marginLeft: 106, marginBottom: 34 },
            ]}
          >
            UID NUMBER:
          </Text>
          <Text style={styles.subtitleSpaced}>To</Text>
          <Text style={styles.subtitle}>
            Council for the Indian School Certificate Examination (CISCE)
          </Text>
        </View>
        <Image
          src="/gps-banner.jpg"
          style={[styles.image, { marginTop: 48 }]}
        />
        <View style={styles.section}>
          <Text style={styles.subtitleBold}>SECONDARY LEVEL DEPARTMENT</Text>
          <Text style={styles.subtitleSpaced}>Bekal</Text>
          <Text style={styles.subtitle}>
            {month.toUpperCase()} {year}
          </Text>
        </View>
      </BorderedPage>

      <BorderedPage>
        <View style={styles.section}>
          <Text style={styles.headingCenter}>DECLARATION</Text>
          <Text style={styles.textBlock} hyphenationPenalty={10000}>
            I undersigned solemnly declare that the{" "}
            {isPractical ? (
              "practical record"
            ) : (
              <>
                project report &ldquo;
                <Text style={styles.textBold}>{projectName.trim()}</Text>&rdquo;
              </>
            )}{" "}
            is based on my work carried out during the course of our study under
            the supervision of {`${teacher.trim()}, ${cleanSubject.trim()}`}{" "}
            faculty.
          </Text>
          <Text style={styles.textBlock}>
            I assert the statement made and conclusions drawn are an outcome of
            my research work. I further certify that
          </Text>
          <View style={styles.list}>
            <View style={styles.listItem}>
              <Text style={styles.listNumber}>I.</Text>
              <Text style={styles.listText}>
                The work contained in the {isPractical ? "record" : "report"} is
                original and has been done by me under the general supervision
                of my supervisor.
              </Text>
            </View>
            <View style={styles.listItem}>
              <Text style={styles.listNumber}>II.</Text>
              <Text style={styles.listText}>
                The work has not been submitted to any other institution for any
                other degree/diploma/certificate in this school.
              </Text>
            </View>
            <View style={styles.listItem}>
              <Text style={styles.listNumber}>III.</Text>
              <Text style={styles.listText}>
                We have followed the guidelines forwarded by the board in
                writing the {isPractical ? "record" : "report"}.
              </Text>
            </View>
          </View>
          <Text style={styles.textRight}>{studentName.toUpperCase()}</Text>
        </View>
      </BorderedPage>

      <BorderedPage>
        <View style={styles.section}>
          <Text style={styles.largeBoldSpaced}>SECONDARY LEVEL DEPARTMENT</Text>
        </View>
        <Image src="/gps-banner.jpg" style={styles.image} />
        <View style={[styles.section, { marginTop: 10 }]}>
          <Text style={styles.headingCenter}>CERTIFICATE</Text>
          <Text style={styles.certificateTextBlock} hyphenationPenalty={10000}>
            This is to certify that{" "}
            <Text style={styles.certificateTextBold}>
              {studentName.trim().toUpperCase()}
            </Text>
            , a student of class {grade} has successfully completed the{" "}
            {isPractical ? (
              "practical record work"
            ) : (
              <>
                research on the project &ldquo;
                <Text style={styles.certificateTextBold}>
                  {projectName.trim()}
                </Text>
                &rdquo;
              </>
            )}{" "}
            under the guidance of {teacher.trim()}, during the year {year - 1}-
            {year} in partial fulfillment of
            {isPractical
              ? ` ${cleanSubject} practical examination `
              : ` ${subject} project `}
            conducted by ISC, New Delhi.
          </Text>
        </View>
        <View
          style={[
            styles.section,
            {
              flexDirection: "row",
              justifyContent: "space-between",
              marginTop: 60,
            },
          ]}
        >
          <Text style={styles.text}>Project Co-Ordinator:</Text>
          <Text style={[styles.text, { textAlign: "right", marginRight: 60 }]}>
            External Examiner(s):
          </Text>
        </View>
        <View style={[styles.section, { marginTop: 50 }]}>
          <Text style={styles.text}>Principal:</Text>
        </View>
      </BorderedPage>

      <BorderedPage>
        <View style={styles.section}>
          <Text style={styles.headingCenter}>ACKNOWLEDGEMENT</Text>
          <Text style={styles.textBlock}>
            Success and final outcome of this{" "}
            {isPractical ? "practical work" : "project"} required lot of
            guidance and assistance from many people and I am extremely
            fortunate to have got this all along the completion of my{" "}
            {isPractical ? "practical work" : "project work"}. Whatever I have
            done is only due to such guidance and assistance and I would not
            forget to thank them.
          </Text>
          <View style={{ marginTop: 8, marginBottom: 10 }}>
            <StretchedLine style={{ fontSize: 12, lineHeight: 1.55 }}>
              First and foremost, I take this opportunity to express my
              gratitude to our Principal
            </StretchedLine>
            <Text
              style={[
                styles.textBlock,
                { marginTop: 0, marginBottom: 0, letterSpacing: -0.15 },
              ]}
            >
              <Text style={styles.textBold}>Mr. Ganesh Kattayat</Text>, for his
              enthusiastic help, valuable suggestions and constant encouragement
              throughout my work. I owe my profound gratitude to our HM{" "}
              <Text style={styles.textBold}>Mrs. Sreeja V</Text>, (HS &amp; HSS
              Section) for her valuable suggestions and support.
            </Text>
          </View>
          <Text style={styles.textBlock}>
            I am indebted to our {isPractical ? "practical" : "project"}{" "}
            coordinator{teacher.toLowerCase().includes(" and ") && "s"}{" "}
            <Text style={styles.textBold}>
              {teacher}, {cleanSubject} Faculty
            </Text>{" "}
            for their timely guidance and support throughout this work.
          </Text>
          <Text style={styles.textBlock}>
            I thank God almighty for all the blessings received during this
            endeavor. Last, but not the least, I thank all my friends and my
            family for the support and encouragement they have given during the
            course of this work.
          </Text>
          <Text style={styles.textRightBold}>{studentName.toUpperCase()}</Text>
        </View>
        <View style={[styles.section, { marginTop: 32 }]}>
          <Text style={styles.text}>Date :</Text>
          <Text style={[styles.text, { marginTop: 10 }]}>Place :</Text>
        </View>
      </BorderedPage>
    </Document>
  );
};

export default PDF;
