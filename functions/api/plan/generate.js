// Cloudflare Pages Functions endpoint to generate a lesson plan

export async function onRequestPost(context) {
  try {
    // Parse JSON body of the POST request
    const body = await context.request.json();

    // Extract parameters or fallback to sensible defaults
    const subject = (body.subject || "علوم").trim();
    const grade = (body.grade || "الأول").trim();
    const lessonTitle = (body.lesson_title || "عنوان درس").trim();
    const standards = (body.standards || "").trim();
    const duration = Number(body.duration_minutes || 45);
    const level = (body.level || "متوسط").trim();

    // Basic MVP plan generator: returns a static plan based on user inputs
    const plan = {
      meta: {
        subject,
        grade,
        lesson_title: lessonTitle,
        duration_minutes: duration,
        level,
        standards: standards || "—"
      },
      lesson_plan: {
        anticipatory_set: {
          time_minutes: 10,
          text: `تمهيد بسؤال محفّز: ما الفرق بين الصلب والسائل والغاز في حياتنا اليومية؟`
        },
        objectives: [
          {
            id: 1,
            text: `أن يميّز الطالب بين حالات المادة الأساسية (صلبة/سائلة/غازية).`,
            activities: `نشاط بطاقات: تصنيف صور لأشياء حسب حالة المادة ضمن مجموعات.`,
            formative_assessment: `أسئلة سريعة + ملاحظة مشاركة الطلاب باستخدام قائمة تحقق بسيطة.`,
            time_minutes: Math.max(10, Math.floor((duration - 15) / 2))
          },
          {
            id: 2,
            text: `أن يذكر الطالب مثالين من البيئة المحيطة لكل حالة من حالات المادة.`,
            activities: `محطة تعلم: يكتب الطلاب أمثلة على ورقة لاصقة ويلصقونها تحت العنوان الصحيح.`,
            formative_assessment: `مراجعة الأمثلة وتصحيحها جماعيًا + سؤال “لماذا وضعت هذا المثال هنا؟”`,
            time_minutes: Math.max(10, Math.floor((duration - 15) / 2))
          }
        ],
        closure: {
          time_minutes: 5,
          text: `خلاصة: نلخص الحالات الثلاث + سؤال خروج: أعطني مثالًا واحدًا لحالة المادة في بيتك.`
        },
        homework: `ارسم 3 أشياء من المنزل تمثل الحالات الثلاث، واكتب تحت كل رسم (صلب/سائل/غاز).`
      },
      next_steps: [
        "الخطوة القادمة: ربط OpenAI لتوليد خطة حسب معايير الوزارة بدقة",
        "ثم: تصدير Word بالقالب الرسمي + PPT + ألعاب"
      ]
    };

    return new Response(JSON.stringify(plan), {
      status: 200,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store"
      }
    });
  } catch (e) {
    return new Response(
      JSON.stringify({ error: "Invalid JSON", details: String(e) }),
      {
        status: 400,
        headers: { "Content-Type": "application/json; charset=utf-8" }
      }
    );
  }
}