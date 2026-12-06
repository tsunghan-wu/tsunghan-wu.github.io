---
layout: archive
title: "Selected Publications"
permalink: /publications/
author_profile: true
---

My research interests focus on **trustworthy AI agents** and **embodied perception systems**.

Please also see my <a href="https://scholar.google.com.tw/citations?user=ykuVSuEAAAAJ">Google Scholar</a> for the complete publication list.

{% include base_path %}

{% assign topics = "Trustworthy Embodied Perception,Text and Visual Generation,Active Learning and Domain Adaptation,Human-Centric AI" | split: "," %}
{% assign intros = "Developing visually grounded models that perceive, reason, and plan reliably.|Text and visual generation that enhance each other.|Efficient learning with selective supervision across domains.|Analyzing model behavior with respect to human input dynamics and preferences." | split: "|" %}

{% for topic in topics %}
  {% assign index = forloop.index0 %}
  {% assign topic_slug = topic | slugify %}
  {% assign topic_pubs = site.publications | where: "selected", true | where: "topic", topic | sort: "date" | reverse %}
  
  <div class="topic-section">
    <input type="checkbox" id="toggle-{{ topic_slug }}" class="see-more-checkbox">
    <div class="topic-header">
      <h2 class="archive__subtitle">{{ topic }}</h2>
      {% assign older_pubs_count = 0 %}
      {% for post in topic_pubs %}
        {% unless post.highlight == "New!" %}
          {% assign older_pubs_count = older_pubs_count | plus: 1 %}
        {% endunless %}
      {% endfor %}

      {% if older_pubs_count > 0 %}
        <label for="toggle-{{ topic_slug }}" class="see-more-label"><span class="toggle-text"></span></label>
      {% endif %}
    </div>
    
    <p class="topic-intro"><i>{{ intros[index] }}</i></p>
    
    <div class="new-papers-list">
      {% for post in topic_pubs %}
        {% if post.highlight == "New!" %}
          {% include archive-single-publication.html %}
        {% endif %}
      {% endfor %}
    </div>

    <div class="older-papers-list">
      {% for post in topic_pubs %}
        {% unless post.highlight == "New!" %}
          {% include archive-single-publication.html %}
        {% endunless %}
      {% endfor %}
    </div>
  </div>

{% endfor %}
