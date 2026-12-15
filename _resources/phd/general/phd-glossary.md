---
layout: single
classes: wide
sidebar:
  nav: "resources"
title: "PhD Glossary"
nav_order: 30
related: false
hide_meta: true
updated: 2026-12-15
toc: false
published: true
---

_Welcome to the PhD Glossary! This page provides definitions and explanations for common terms and concepts you may encounter during your PhD journey. Use the alphabetical navigation below to jump to the desired letter._

{% assign glossary_terms = site.data.phd_glossary | sort: 'term' %}
{% assign used_letters = "" | split: "" %}

{% for item in glossary_terms %}
  {% assign first_letter = item.term | slice: 0, 1 | upcase %}
  {% unless used_letters contains first_letter %}
    {% assign used_letters = used_letters | push: first_letter %}
  {% endunless %}
{% endfor %}

<div class="glossary-nav">
  {% assign letters = "A,B,C,D,E,F,G,H,I,J,K,L,M,N,O,P,Q,R,S,T,U,V,W,X,Y,Z" | split: "," %}
  {% for letter in letters %}
    {% if used_letters contains letter %}
      <a href="#{{ letter }}">{{ letter }}</a>
    {% else %}
      <span class="disabled">{{ letter }}</span>
    {% endif %}
  {% endfor %}
</div>

<div class="glossary">
  {% for letter in used_letters %}
    <h2 id="{{ letter }}">{{ letter }}</h2>
    {% for item in glossary_terms %}
      {% assign first_letter = item.term | slice: 0, 1 | upcase %}
      {% if first_letter == letter %}
        <details class="term">
          <summary>{{ item.term }}</summary>
          <div class="term-details">
            <p class="pronunciation">{{ item.pronunciation }}</p>
            <p class="definition">{{ item.definition }}</p>
            {% if item.etymology %}
              <p class="etymology"><em>Etymology: {{ item.etymology }}</em></p>
            {% endif %}
            {% if item.related_terms %}
              <p class="related-terms"><b>Related terms</b>: {% for term in item.related_terms %}<em>{{ term }}</em>{% unless forloop.last %}, {% endunless %}{% endfor %}</p>
            {% endif %}
          </div>
        </details>
      {% endif %}
    {% endfor %}
  {% endfor %}
</div>