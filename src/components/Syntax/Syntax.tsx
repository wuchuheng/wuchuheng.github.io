/**
 *  This file is part of emailNotes.
 *
 * @Description Say something for this file.
 * @Author      wuchuheng<root@wuchuheng.com>
 * @Time        2023/1/13 16:09
 */
import React from "react";
import styled from "styled-components";
import { Highlight, themes } from "prism-react-renderer";

const Pre = styled.pre`
  text-align: left;
  margin: 1em 0;
  padding: 0.5em;
  overflow: scroll;
`;

const Line = styled.div`
  display: table-row;
`;

const LineNo = styled.span`
  display: table-cell;
  text-align: right;
  padding-right: 1em;
  user-select: none;
  opacity: 0.5;
`;

const LineContent = styled.span`
  display: table-cell;
`;

const WithLineNumbers: React.FC<{code: string}> = ({code}) => (
    <Highlight theme={themes.vsLight} code={code} language="jsx">
        {({ className, style, tokens, getLineProps, getTokenProps }) => (
            <Pre className={className} style={style}>
                {tokens.map((line, i) => (
                    <Line key={i} {...getLineProps({ line })}>
                        <LineNo>{i + 1}</LineNo>
                        <LineContent>
                            {line.map((token, key) => (
                                <span key={key} {...getTokenProps({ token })} />
                            ))}
                        </LineContent>
                    </Line>
                ))}
            </Pre>
        )}
    </Highlight>
);

export default WithLineNumbers;
