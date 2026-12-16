/* PORTFOLIO PROJECTS — add and edit projects here.
   TO ADD A PROJECT: copy one object from the Portfolio Editor, including its
   trailing comma, and paste it directly below the PASTE marker inside the array.
   To edit an existing project, replace its object, not the whole array.
   You can also replace the whole file with the editor's full-file export.

   FIELD GUIDE
   id: unique lowercase identifier (letters, numbers, hyphens); used in URL.
   title, year, format, description: text displayed in the gallery and entry.
   categories: list of sidebar/filter names. A project can have multiple.
   tags: searchable keywords; click a tag to filter the gallery.
   thumbnail, hoverImage, hero: {"src":"assets/folder/file.jpg","alt":"Description","caption":"Optional caption"}.
   Upload images to GitHub in the indicated folders; case-sensitive filenames.
   featured: true moves item first; published: false hides it but is NOT private.
   sample: true shows a sample label. Set false only when ready.
   links: [{"text":"Try it","url":"https://example.com","primary":true}].
   relatedPosts: journal entry IDs.

   OPTIONAL V1.1 LAYOUT (omit fields to keep the original appearance):
   align: "left", "center" or "right" for text, headings, images, gallery,
   videos, links, quotes and code blocks. For media, choose width "small",
   "medium" or "full"; captionAlign controls image/video caption alignment.
   columns blocks accept ratio "30:70", "50:50" or "70:30".
   Entry titleAlign and descriptionAlign control the title and introduction.

   CONTENT BLOCKS — add, remove and reorder objects inside content.
   {"type":"heading","id":"overview","text":"Overview"} — level 2, section link.
   {"type":"heading","level":3,"text":"Subheading"} — smaller heading.
   {"type":"text","text":"Your paragraph.\n\nSecond paragraph."}
   {"type":"image","src":"assets/my-project/photo.jpg","alt":"Description","caption":"Caption","width":"full"}
   Width may be small, medium or full. Click a displayed image to open full size.
   {"type":"gallery","columns":2,"images":[{"src":"assets/my-project/photo.jpg","alt":"Description","caption":"Caption"}]}
   {"type":"video","url":"https://www.youtube.com/watch?v=VIDEO_ID","caption":"Optional"}
   Paste an ordinary YouTube (including Shorts) or Vimeo link; embed is generated.
   {"type":"columns","left":[{"type":"text","text":"Left"}],"right":[{"type":"text","text":"Right"}]}
   {"type":"link","text":"Visit project","url":"https://example.com"}
   {"type":"quote","text":"Quote","credit":"Source"}
   {"type":"code","text":"Code to display (never executed)","language":"javascript"}
   {"type":"divider"}
   For a diagram, use an image block (PNG or SVG). No HTML is required.
   Use JSON-style double quotes; escape quotes inside strings as \".
   Do not upload private drafts to a public repo, even if published:false.
*/
window.PORTFOLIO_PROJECTS = [
  // >>> PASTE NEW PROJECTS BELOW THIS LINE <<<

  // >>> END OF NEW PROJECT SECTION <<<

  // EXISTING PUBLISHED ENTRIES
  {
    "id": "bubble-pop",
    "title": "Bubble Pop",
    "year": "2026",
    "format": "Interactive phone experience",
    "categories": [
      "Interactive Media"
    ],
    "tags": [
      "Collaboration",
      "Interaction Design"
    ],
    "description": "A phone as a temporary creative ecosystem where everything you create becomes a part of someone else's experience.",
    "thumbnail": {
      "src": "assets/bubble-pop/thumbnail.jpg",
      "alt": "Collective starting screen."
    },
    "hoverImage": {
      "src": "assets/bubble-pop/hoverimage.jpg",
      "alt": "Collective mode drawing."
    },
    "hero": {
      "src": "assets/bubble-pop/hero.jpg",
      "alt": "Participants using Bubble Pop",
      "caption": "Participants using Bubble Pop during Playtest 2."
    },
    "featured": true,
    "published": true,
    "sample": false,
    "links": [],
    "relatedPosts": [],
    "content": [
      {
        "type": "heading",
        "id": "overview",
        "text": "Overview"
      },
      {
        "type": "text",
        "text": "Bubble Pop is an experiment on how we can use our phones to creatively communicate with each other. The idea is to create a temporary creative ecosystem where everything you contribute becomes part of someone else's experience.\n\nThere are two modes, Collective and Anonymous. Through tapping, tilting and shaking their phones, participants can discover hidden content, create drawings and build upon what others have made. Everyone has the choice to contribute, pass or simply observe."
      },
      {
        "type": "link",
        "text": "Try Bubble Pop now!",
        "url": "https://nyxsywyxsy.github.io/Bubble-Pop/",
        "primary": false
      },
      {
        "type": "video",
        "url": "https://youtube.com/shorts/r5XfsrA07hw?si=sjoa66M3A7kEqmjr",
        "caption": "Bubble Pop in action!"
      },
      {
        "type": "gallery",
        "columns": 2,
        "images": [
          {
            "src": "assets/bubble-pop/collective_mode.jpg",
            "alt": "Collective drawing interface",
            "caption": "In Collective, everyone takes turns adding to one shared drawing using their own phones. Participants can add to what's already there or pass their turn. While waiting, they can pop bubbles and discover earlier versions of the artwork. Once everyone has had a turn, the group can vote to continue building upon the drawing or leave it as it is."
          },
          {
            "src": "assets/bubble-pop/anonymous_mode.jpg",
            "alt": "Anonymous drawing interface",
            "caption": "In Anonymous, everyone can freely interact without having to wait for each other. Participants pop mystery bubbles to discover existing artworks, drawing prompts, responses to prompts or blank canvases. They can build upon someone else's drawing or create something of their own for others to discover, all while remaining anonymous."
          }
        ]
      },
      {
        "type": "heading",
        "id": "development",
        "text": "Development"
      },
      {
        "type": "heading",
        "text": "01: Demo - Where it Started",
        "level": 3
      },
      {
        "type": "text",
        "text": "My original idea for Bubble Pop was to turn the phone into an unusual communication interface, where people would have to experiment to uncover a hidden message. I was particularly inspired by Exquisite Corpse, Yoko Ono's Grapefruit and David Jensenius' Telephone Booth, as they all had some level of anonymous or unusual interaction to them.\n\nI started by creating the bubble itself, experimenting with layered shapes, colours and opacity until I had the look I wanted. From there I experimented with tilt, glitching effects and different popping animations."
      },
      {
        "type": "image",
        "src": "assets/bubble-pop/demo.png",
        "alt": "demo-image",
        "caption": "The first version of Bubble Pop, October 2026.",
        "width": "small",
        "align": "left"
      },
      {
        "type": "text",
        "text": "The first prototype started with a bubble and the instruction “reveal what's hidden.” Tilting the phone revealed an image, tilting it further distorted it, and shaking the phone made the bubble pop. Participants could then leave behind a drawing of their own, though at this point the drawings weren't actually being shared between phones.\n\nAfter testing this version, I noticed how different everyone's way of interacting was. Some people's first instinct was to shake the phone, while others wanted to tap or tilt more. Some also found the shaking interaction difficult. It made me reconsider how much guidance to give people without taking away from the experience of discovering things themselves."
      },
      {
        "type": "video",
        "url": "https://www.youtube.com/shorts/DCgdlwIBm70",
        "caption": "Video of Demo."
      },
      {
        "type": "heading",
        "level": 3,
        "text": "02: Playtest 1 - Building a Collaborative Experience"
      },
      {
        "type": "text",
        "text": "For the next version I wanted the inputs people created to actually affect another person's experience. I started by testing one of the main ideas behind the project: passing a piece of media between people and seeing how it evolved.\n\nFive participants used their own phones to take turns receiving and editing the same drawing. I wanted to see how people would approach adding to someone else's drawing and whether it would feel collaborative even though everyone was using their own devices."
      },
      {
        "type": "image",
        "src": "assets/bubble-pop/playtest1.png",
        "alt": "playtest 1 - image",
        "caption": "Testing the first collaborative version of Bubble Pop, November 2026.",
        "width": "small",
        "align": "left"
      },
      {
        "type": "text",
        "text": "Something I found interesting was how conscious people were of leaving enough space for everyone else. The first person's drawing also influenced everyone else's contributions. People mostly focused on their own phones rather than interacting directly with each other, and the collaboration happened through the drawing itself.\n\nBased on the feedback I added more drawing colours, brush sizes, zooming, a shared bubble-pop counter and the ability to discover previous versions of the artwork through floating bubbles."
      },
      {
        "type": "video",
        "url": "https://www.youtube.com/shorts/JjNr_aqkKsw",
        "caption": "Video of Playtest 1."
      },
      {
        "type": "heading",
        "text": "03: Playtest 2 - Collective and Anonymous",
        "level": 3
      },
      {
        "type": "text",
        "text": "I then developed two different modes to explore how different forms of collaboration and anonymity affect what people choose to create. One of the bigger issues I encountered was getting contributions to save after people left the experience. This led me to rethink my original idea of Worldwide Mode and instead develop Anonymous Mode, incorporating the temporary nature of the experience into the concept itself.\n\nMost participants seemed to prefer Anonymous Mode because there was more freedom in what they could do and they didn't have to wait for other people to finish drawing. Interestingly, participants still seemed to prefer having some sort of direction when drawing rather than starting with a completely blank canvas."
      },
      {
        "type": "image",
        "src": "assets/bubble-pop/playtest2.jpg",
        "alt": "playtest2 - image",
        "caption": "The last playtest version, December 2026.",
        "width": "small",
        "align": "left"
      },
      {
        "type": "text",
        "text": "Participants were more careful with what they drew in Collective Mode because they didn't want to ruin someone else's drawing or make it difficult for the next person to contribute. However, most didn't think having their name attached to their contributions would make much of a difference. This made me realize that the structure of the collaboration itself may have had more of an influence on their creative decisions than anonymity.\n\nOne of the more unexpected findings was that the brush colours and sizes changing for everyone created a form of accidental sabotage. Some people actually enjoyed this as it encouraged more direct communication between participants."
      },
      {
        "type": "video",
        "url": "https://www.youtube.com/watch?v=nfYz8-bEgG4&feature=youtu.be",
        "caption": "Video of Playtest 2."
      },
      {
        "type": "heading",
        "text": "04: The Final Version",
        "level": 3
      },
      {
        "type": "text",
        "text": "For the final version I made the drawing settings individual to each phone, automated the turn system, added instructional pop-ups and introduced a voting system in Collective Mode. I also brought back the original bubble visuals and popping animations, refining the experience while keeping many of the interactions people enjoyed from the earlier versions."
      },
      {
        "type": "image",
        "src": "assets/bubble-pop/final_version.jpg",
        "alt": "",
        "caption": "The final version of Bubble Pop, December 2026.",
        "width": "small",
        "align": "left"
      },
      {
        "type": "heading",
        "text": "Technical",
        "level": 2
      },
      {
        "type": "image",
        "src": "assets/bubble-pop/technical_diagram.png",
        "alt": "",
        "caption": "The technical system behind Bubble Pop.",
        "width": "full"
      },
      {
        "type": "text",
        "text": "Bubble Pop is a web-based experience that uses JavaScript and p5.js for the interface, drawing tools and animations. I used p5-phone for the physical interactions and p5-phone Share to allow multiple phones to communicate with each other.\n\nEach phone has its own drawing settings, while completed contributions, previous versions and other shared information are passed between phones through the server. In Collective Mode, one phone is assigned to manage the turn system and voting. I also used JSON files to bring my own starting artworks into Anonymous Mode."
      },
      {
        "type": "heading",
        "text": "My Development Process",
        "level": 3
      },
      {
        "type": "text",
        "text": "Throughout the development of Bubble Pop I created sketches, diagrams and written plans to work through how I wanted the interactions to work. I used AI to assist with generating code and troubleshooting, especially as the developments became more complex. I made sure it explained each part of the code so I could understand how it worked and troubleshoot when things went wrong.\n\nAfter each playtest I went through my notes, brainstormed changes and updated my plan.md. I then worked through the changes step by step, testing each version between phones and refining it until I was happy with the result. I hosted the project through GitHub Pages and manually managed all of my GitHub commits myself."
      },
      {
        "type": "link",
        "text": "View project code on GitHub",
        "url": "https://github.com/nyxsywyxsy/Bubble-Pop"
      }
    ]
  },
];
