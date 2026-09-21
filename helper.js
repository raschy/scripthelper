'use strict';

const core = require("./helper_core");
const datapoints = require("./helper_datapoints");
const files = require("./helper_files");

function create(iob, config = {}) {

    const dp = datapoints.create(iob, config);

    return {
        ...core,
        ...dp,

        appendDataToFile: files.appendDataToFile,
        writeLog: files.writeLog
    };
}

module.exports = {
    create
};
