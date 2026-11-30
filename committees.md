---
title: Committees
---

## Workshop co-chairs

<ul class="people">
{%- for person in site.data.organizers %}
  {% include person.html person=person %}
{%- endfor %}
</ul>

## Programme committee

{% if site.data.committee.show -%}
<ul class="members">
{%- for m in site.data.committee.members %}
  <li><span class="members__name">{{ m.name }}</span><span class="members__affiliation">{{ m.affiliation }}</span></li>
{%- endfor %}
</ul>
{%- else -%}
<p class="notice">The programme committee will be announced soon.</p>
{%- endif %}
