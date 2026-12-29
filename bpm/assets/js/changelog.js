$(function () {
  // Update the log text
  function updatesLogTag(string) {
    let Obj = {
      "Added:": "<b>🚀 Added:</b>",
      "Updated:": "<b>🔥 Updated:</b>",
      "Fixed:": "<b>✅ Fixed:</b>",
      "Removed:": "<b>❌ Removed:</b>",
    }

    return string.replace(/Added:|Updated:|Fixed:|Removed:/gi, function (matched) {
      return Obj[matched]
    })
  }

  // Generate Dynamic Log File.
  function generateDynamicLog(data) {
    const $dynamic_log = $("#dynamic_log")
    const commonLogText = "<b>🔥 Updated:</b> Plugin translation file & documentation."
    if ($dynamic_log.length) {
      data.forEach((element) => {
        var outputHtml = "<div>"

        outputHtml += `<p class="log_date">` + element[0] + `</p>`

        if (element[1].length > 0) {
          // console.log(element[1])

          outputHtml += `<ul class="square-list">`

          element[1].forEach((log) => {
            outputHtml += `<li>` + updatesLogTag(log) + `</li>`
          })

          outputHtml += `<li>` + commonLogText + `</li>`
          outputHtml += `</ul>`
        }

        outputHtml += "</div>"

        $dynamic_log.before(outputHtml)
      })
    } else {
      alert("#dynamic_log is missing. Example: srcare doc")
    }
  }

  // Update Version and Last Update Info

  function updateMetaInfo(metaData) {
    const $lastUpdate = $(".update"),
      $ver = $(".ver")

    if ($lastUpdate.length) {
      $ver.html("").html(metaData[0])
      $lastUpdate.html("").html(metaData[1])
    } else {
      alert(".update is missing. Example: srcare doc")
    }
  }
  // Change only the version and date
  var metaData = ["2.0.1", "26/12/2026"]
  updateMetaInfo(metaData)

  // Just add a new row.
  var changeLogData = [
    // Add a new row below this comment.
    ["2026, December, 26 - v 2.0.1", ["Added: Optional post-quiz feedback ratings and comments", "Added: BPM Blocks category for poll and quiz blocks", "Added: Poll block controls for results, vote counts, and hiding the poll after voting", "Fixed: Right-to-left poll question and option alignment", "Updated: Quiz Results report to display ratings and comments", "Updated: Organized the BWL Poll admin menu and refreshed block and quiz documentation", "Updated: Quiz AJAX, Question Bank, dashboard, and importer documentation"]],
    ["2025, June, 25 - v 2.0.0", ["Updated: Plugin for WordPress 6.8.2", "Updated: Plugin translation .POT file"]],
    ["2023, August, 25 - v 1.1.3", ["Updated: Plugin translation .POT file"]],
  ]
  generateDynamicLog(changeLogData)
})
